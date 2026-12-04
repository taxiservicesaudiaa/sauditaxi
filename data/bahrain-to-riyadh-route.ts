import type { Faq } from "@/data/faqs";
import { KFC_PHOTOS } from "@/data/bahrain-causeway-page";

/**
 * /routes/bahrain-to-riyadh — copy for components/routes/BahrainRiyadhRouteView.tsx (report 106).
 *
 * Intent: "I'm in Bahrain and need to get to Riyadh: drive or fly, how long, how much, what at the border?"
 * Kept distinct from the reverse page /routes/riyadh-to-bahrain (report 97), which tells the long drive east first and
 * ends with Bahrain entry. This page starts with the border (Saudi entry), compares the road with flying, and
 * finishes with drop-off areas in Riyadh.
 *
 * OWNER-CONFIRMED: pickups anywhere in Bahrain; the same driver and vehicle cross the causeway and continue to the
 * customer's Riyadh destination (1 Dec 2026); toll sentence "The causeway toll and the vehicle's Bahrain insurance
 * and permits are included in your quotation." (1 Dec 2026); 24/7 on cross-border pages (1 Dec 2026); stops on request
 * and no overnight stays (30 Nov 2026); drivers speak Arabic and Urdu (1 Dec 2026); price — private SUV 2,000 SAR one
 * way for the vehicle, other vehicles on request (3 Dec 2026).
 * NOT published (unconfirmed): flight tracking, name boards or an arrivals-hall meeting at BAH, free waiting, luggage
 * help, border times, fuel or other inclusions beyond the toll sentence, English-speaking drivers, TGA licensing.
 *
 * Routing (OSRM, 3 Dec 2026), driving only, light traffic:
 *   to central Riyadh (24.7136, 46.6753) from Budaiya 457.7 km 271 min · Seef 464.0 km 274 min · Manama, Bab Al Bahrain
 *   467.9 km 276 min · Riffa 467.8 km 277 min · Juffair 470.9 km 280 min · Bahrain International Airport 474.7 km
 *   284 min · Amwaj Islands 482.2 km 289 min. Valhalla Manama → central Riyadh 470.4 km (its time adds a border allowance).
 *   from Manama to KAFD 464.0 km 274 min · Riyadh Airport T2 462.0 km 276 min · Olaya (Kingdom Centre) 468.3 km
 *   276 min · Diriyah (At-Turaif) 470.2 km 279 min · Diplomatic Quarter 478.0 km 283 min.
 *   Road sequence: Bahrain streets → King Fahd Causeway (80M) ≈21 km → Highway 95 ≈27 km → Highway 40 ≈383 km →
 *   Eastern Ring Road into Riyadh.
 * Flights: nonstop BAH–RUH about 1 h 15–25 min (flight-schedule sites, Dec 2026); not tied to named airlines because
 * Riyadh airport reopened only T1 and T2 after the Oct 2026 suspension (RUH_STATUS_NOTICE) and some airlines have not
 * restarted Riyadh flights. Fares are not published.
 * Entry: GCC residents may apply for Saudi Arabia's eVisa online (Visit Saudi; Gulf press 2022–2026); requirements
 * vary, so the page points to ksavisa.sa, kfca.sa and ZATCA rather than giving immigration advice.
 */

export const B2R_PATH = "/routes/bahrain-to-riyadh";
export const B2R_REVIEWED = "2026-12-03";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const B2R_PHOTOS = {
  hero: {
    src: "/images/riyadh/riyadh-skyline-faisaliah-kingdom-dusk.webp",
    alt: "The Riyadh skyline at dusk, with the lit spire of Al Faisaliah Tower on the right and the Kingdom Centre's arch in the middle, above the city's low-rise streets",
    caption: "Riyadh at dusk: Al Faisaliah Tower and the Kingdom Centre",
    w: 1600,
    h: 900,
    credit: { title: "Riyadh Skyline", author: "B.alotaby", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Riyadh Skyline.jpg") },
  },
  bay: {
    src: "/images/bahrain/bahrain-bay-manama-towers.webp",
    alt: "Towers around Bahrain Bay in Manama under a hazy sky, with the twisting glass tower in the centre and the twin sails of the Bahrain Financial Harbour on the left",
    caption: "Bahrain Bay, Manama: many Riyadh trips start at a hotel or office here",
    w: 1400,
    h: 704,
    credit: { title: "Manama Bahrain Bay 01", author: "Zairon", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Manama Bahrain Bay 01.jpg") },
  },
  causeway: KFC_PHOTOS.tower,
  roads: {
    src: "/images/riyadh/riyadh-highway-interchange-aerial.webp",
    alt: "Aerial view straight down on a Riyadh highway interchange, with cars on the main road and two curving flyovers crossing it",
    caption: "Into Riyadh: the last few kilometres are on the city's ring roads and expressways",
    w: 1400,
    h: 788,
    credit: { title: "Riyadh aerial highway", author: "Ville Hyvönen", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/", source: commons("Riyadh aerial highway.jpg") },
  },
};

export const B2R = {
  h1: "Bahrain to Riyadh Private Transfer",
  kicker: "Cross-border private transfer · Bahrain → Riyadh",
  intro:
    "We collect you in Bahrain, cross the King Fahd Causeway with you and drive on to your hotel, home or office in Riyadh, in the same car with the same driver. The border comes first and the long road west follows. We work 24/7.",
  summary:
    "Bahrain to Riyadh is about 458–482 km by road, depending on where you are collected: about 468 km from central Manama to central Riyadh. Driving takes about 4½–5 hours, and time at the King Fahd Causeway border is extra. The route crosses the causeway into Saudi Arabia near Al Khobar, then follows Highway 95 and Highway 40 west to Riyadh. A private SUV costs from 2,000 SAR one way for the whole vehicle, with the causeway toll included.",
  ticket: {
    label: "Private SUV · one way",
    price: "From 2,000 SAR",
    per: "for the whole vehicle, not per person",
    rows: [
      { k: "By road", v: "≈458–482 km" },
      { k: "Driving", v: "About 4½–5 hours" },
      { k: "Border", v: "King Fahd Causeway" },
      { k: "Same car", v: "Bahrain → Riyadh" },
    ],
    note: "Driving time in normal traffic. Time at the border is extra and varies.",
  },
  answer: {
    heading: "Bahrain to Riyadh at a glance",
    items: [
      { q: "How far?", a: "About 468 km from central Manama to central Riyadh, or 458–482 km depending on your pickup." },
      { q: "How long?", a: "About 4½–5 hours of driving, plus time at the border." },
      { q: "Which way?", a: "King Fahd Causeway, then Highway 95 past Al Khobar and Highway 40 west to Riyadh." },
      { q: "How much?", a: "From 2,000 SAR one way for a private SUV. Other vehicles on request." },
    ],
  },
  fly: {
    heading: "Drive or fly to Riyadh?",
    intro:
      "A nonstop flight from Bahrain to Riyadh is about 1¼ hours in the air. The road takes longer, but it goes from your door in Bahrain to your door in Riyadh. Which suits you depends on where you start, where you're going and how many of you there are.",
    road: {
      title: "By road, in a private car",
      steps: [
        "Collected from your hotel, home or office in Bahrain",
        "Border formalities on the King Fahd Causeway",
        "About 4½–5 hours of driving, with stops when you ask",
        "Dropped at your address in Riyadh",
      ],
      good: "Best for families, groups, heavy luggage and anyone going to an address rather than the airport.",
    },
    air: {
      title: "By air, BAH to RUH",
      steps: [
        "A transfer to Bahrain International Airport",
        "Check-in, security and boarding, by your airline's rules",
        "About 1 hour 15–25 minutes in the air",
        "Arrival at King Khalid International Airport and a 20–50 km drive into Riyadh",
      ],
      good: "Best for solo travellers with light bags whose flight times fit their day.",
    },
    status:
      "Riyadh airport has reopened Terminals 1 and 2 since the October 2026 suspension, and some airlines have not restarted Riyadh flights. If you plan to fly, check that your airline is operating the route.",
  },
  day: {
    heading: "How the journey goes, from Bahrain to Riyadh",
    intro: "Going this way, the border is near the start of the day. After that it is one long road west.",
    stages: [
      { km: "0", title: "Pickup in Bahrain", text: "Your driver collects you at the address in your booking: a hotel in Manama, Seef or Juffair, a home in Riffa or Amwaj, an office, or Bahrain International Airport. The pickup point is confirmed with you individually." },
      { km: "≈20–35", title: "King Fahd Causeway", text: "The causeway starts on Bahrain's west coast. Halfway across, on Passport Island, you complete the border formalities for leaving Bahrain and entering Saudi Arabia. Your driver and car stay with you and carry on." },
      { km: "≈50–80", title: "Al Khobar and Highway 95", text: "On the Saudi side the road reaches Al Khobar and Dhahran, then joins Highway 95. A natural place for a first stop if you want one." },
      { km: "≈80–460", title: "Highway 40, west across the Kingdom", text: "About 380 km on Highway 40, the main road between the Gulf coast and the capital, across the Eastern Province and into Riyadh Region. Ask the driver to stop whenever you need to, for prayer, food or rest." },
      { km: "≈458–482", title: "Into Riyadh", text: "The highway meets Riyadh's Eastern Ring Road, and the driver takes you on to the hotel, home, office or airport in your booking." },
    ],
  },
  border: {
    heading: "Entering Saudi Arabia at the causeway",
    intro: "Both countries' border controls are on Passport Island, in the middle of the causeway. You leave Bahrain and enter Saudi Arabia there, before the road reaches the Saudi coast.",
    points: [
      { title: "Passport", text: "Valid for your trip, for everyone travelling, children included." },
      { title: "Saudi visa or entry permission", text: "GCC citizens usually travel on their national ID card. Residents of GCC countries may be able to apply for Saudi Arabia's eVisa online. Other travellers need the visa that matches their nationality and purpose." },
      { title: "Leaving Bahrain", text: "If you live in Bahrain, check that your residence permit and any re-entry rules cover your trip." },
      { title: "Customs", text: "Check what you may bring into Saudi Arabia and declare anything required." },
    ],
    note: "Rules differ for each nationality and type of residence, and they can change, so treat this as a starting point and confirm with the official sites below. Saudi and Bahraini officers decide on entry and inspections, and how long the crossing takes depends on the day and the hour.",
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi Arabia's official visa platform)" },
      { href: "https://kfca.sa/en", label: "King Fahd Causeway Authority" },
      { href: "https://zatca.gov.sa/en/Pages/default.aspx", label: "ZATCA (Saudi customs)" },
    ],
    privacy: "We never need passport copies or visa numbers to book. Keep them off the enquiry form.",
  },
  pickups: {
    heading: "Pickup anywhere in Bahrain",
    intro: "Road distance and driving time to central Riyadh from common pickup areas, measured for this page. Places on the west side of the island are a little closer to the causeway.",
    rows: [
      { name: "Budaiya, near the causeway", km: "≈458 km", time: "about 4½ h" },
      { name: "Seef", km: "≈464 km", time: "about 4½ h" },
      { name: "Manama (Bab Al Bahrain)", km: "≈468 km", time: "about 4¾ h" },
      { name: "Riffa", km: "≈468 km", time: "about 4¾ h" },
      { name: "Juffair", km: "≈471 km", time: "about 4¾ h" },
      { name: "Bahrain International Airport, Muharraq", km: "≈475 km", time: "about 4¾ h" },
      { name: "Amwaj Islands", km: "≈482 km", time: "about 4¾–5 h" },
    ],
  },
  dropoffs: {
    heading: "Where in Riyadh?",
    intro: "From central Manama to common destinations in Riyadh. Time at the border is extra.",
    rows: [
      { name: "King Abdullah Financial District (KAFD)", km: "≈464 km", time: "about 4½ h" },
      { name: "King Khalid International Airport (RUH)", km: "≈462 km", time: "about 4½–4¾ h" },
      { name: "Olaya and the Kingdom Centre", km: "≈468 km", time: "about 4¾ h" },
      { name: "Diriyah and At-Turaif", km: "≈470 km", time: "about 4¾ h" },
      { name: "Diplomatic Quarter", km: "≈478 km", time: "about 4¾ h" },
    ],
    airport: "Going straight to Riyadh airport for a flight? Allow for time at the border as well as the drive, and check your terminal with your airline: Riyadh airport is running on Terminals 1 and 2 since its October 2026 reopening.",
  },
  price: {
    heading: "Bahrain to Riyadh price",
    intro: "The fare is for the car, not each traveller, as long as everyone and the luggage fit. It starts from 2,000 SAR, and we confirm the exact fare before you travel.",
    vehicle: "Private SUV",
    amount: "From 2,000 SAR",
    per: "Bahrain to Riyadh, one way",
    examples: "A GMC Yukon, Toyota Land Cruiser or another SUV of that size",
    covers: [
      "Collection from your hotel, home, office or Bahrain International Airport",
      "One driver and one SUV from Bahrain to the door in Riyadh",
      "The King Fahd Causeway toll and the car's Bahrain insurance and permits",
    ],
    notCovered: "Each passenger's Saudi visa or entry fees.",
    others: "Travelling alone with one bag, or as a large group? Ask for a sedan, a van or a minibus and we'll send you the fare for it.",
  },
  travellers: {
    heading: "Who takes this road",
    items: [
      { title: "Families", text: "One car for everyone and the luggage, with stops when the children need them. Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
      { title: "Business travellers", text: "From a meeting in Manama to KAFD or an office in Olaya without the airport at either end." },
      { title: "Weekend and holiday visitors", text: "Bahrain residents visiting Riyadh for an event, family or Boulevard City, with the car waiting at the door." },
      { title: "Onward travellers", text: "Heading to Riyadh airport for a flight, or continuing to Makkah or Madinah after Riyadh as a separate booking." },
    ],
  },
  vehicles: {
    heading: "Choosing your vehicle",
    intro: "Count the people and the bags, then pick the category with room for both. Fares for everything except the SUV are sent on request, and the models listed are typical examples.",
  },
  booking: {
    heading: "How booking works",
    items: [
      { title: "Pickup", text: "Your address or hotel in Bahrain, or Bahrain International Airport." },
      { title: "Destination", text: "Your hotel, address or the airport in Riyadh." },
      { title: "When and who", text: "The day you travel, the time you'd like to leave, and how many people and bags." },
      { title: "Confirmation", text: "You get the vehicle and your exact fare in writing; the SUV starts from 2,000 SAR." },
      { title: "Travel", text: "Your driver collects you and stays with you to Riyadh. Drivers speak Arabic and Urdu." },
    ],
  },
  cta: {
    heading: "Book Your Bahrain to Riyadh Transfer",
    text: "Send the Bahrain pickup, the Riyadh drop-off, your travel day and the number of travellers and suitcases. The SUV fare starts from 2,000 SAR, and the exact fare is confirmed with you before the day.",
  },
};

export const B2R_FAQS: Faq[] = [
  { question: "How much is a taxi from Bahrain to Riyadh?", answer: "Our private SUV transfer from Bahrain to Riyadh starts from 2,000 SAR one way, and we confirm the exact fare before you travel. For a sedan, van or minibus, ask and we'll send the fare." },
  { question: "Does the fare go up with more passengers?", answer: "No. The fare, from 2,000 SAR, is for the SUV, not for each seat, so it doesn't change with the number of travellers as long as everyone and the luggage fit." },
  { question: "How far is Riyadh from Bahrain by road?", answer: "About 468 km from central Manama to central Riyadh. Depending on where you are collected in Bahrain, it is about 458–482 km." },
  { question: "How long does it take to drive from Bahrain to Riyadh?", answer: "Plan on 4½–5 hours behind the wheel, then add the time you spend at the causeway border, which changes from day to day. That is why we don't quote a fixed arrival time." },
  { question: "Is it quicker to fly or drive from Bahrain to Riyadh?", answer: "The flight is about 1¼ hours in the air, but you also need time to get to Bahrain International Airport, check in and get from Riyadh airport into the city. Driving takes longer but goes door to door, which often suits families, groups and travellers with luggage." },
  { question: "Which route does the driver take?", answer: "Across the King Fahd Causeway into Saudi Arabia, past Al Khobar and Dhahran on Highway 95, then about 380 km west on Highway 40 to Riyadh." },
  { question: "Do I change cars at the border?", answer: "No. The same driver and vehicle collect you in Bahrain, go through the crossing with you and take you to your destination in Riyadh." },
  { question: "What documents do I need to enter Saudi Arabia?", answer: "A valid passport and the Saudi visa or entry permission that applies to you. GCC citizens usually travel on their national ID card, and residents of GCC countries may be able to apply for Saudi Arabia's eVisa online. Check the current rules on official sources before you travel." },
  { question: "Can you pick me up at Bahrain International Airport?", answer: "Yes. Bahrain International Airport is one of the pickup points we serve. The meeting point is confirmed with you individually when you book." },
  { question: "Can you take me to Riyadh airport?", answer: "Yes. King Khalid International Airport is about 462 km from central Manama. Allow for time at the border as well as the drive, and check your terminal with your airline." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "Will the driver stop for prayer or food?", answer: "Yes, whenever you ask. Al Khobar on the Saudi side and the fuel stations along Highway 40 are the usual places." },
  { question: "Can I leave Bahrain late at night?", answer: "Yes. We work 24/7, so an early-morning or late-night departure is fine." },
  { question: "Can I request child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "What languages do the drivers speak?", answer: "Our drivers speak Arabic and Urdu." },
  { question: "Can I book the return trip from Riyadh to Bahrain?", answer: "Yes. Riyadh to Bahrain is the same one-car service and a private SUV also starts from 2,000 SAR one way." },
];
