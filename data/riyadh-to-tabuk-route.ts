import type { Faq } from "@/data/faqs";

/**
 * /routes/riyadh-to-tabuk — copy for components/routes/RiyadhTabukRouteView.tsx (report 101).
 *
 * Routing (1 Dec 2026), central Riyadh (24.7136, 46.6753) → central Tabuk (28.3835, 36.5662):
 *   OSRM fastest: 1,349.4 km, 13.8 h — Highway 65 through Buraidah (≈347 km), past Hail (≈18 km from the
 *     centre, ≈609 km), north near Dumat al-Jandal (≈937 km), Highway 80 west, Highway 15 into Tabuk.
 *   Valhalla fastest: 1,356.5 km, 12.5 h (alternate 1,377.8 km, 14.0 h).
 *   Via Hail and Tayma (Highway 65 → Highway 70 → Highway 15): OSRM 1,282.5 km, 13.9 h; Valhalla 1,288.9 km, 13.2 h.
 *   Shown: ≈1,285–1,355 km and about 12½–14 hours of driving, before breaks.
 *   Reverse-geocoded samples on the fastest line: Thadiq, Al Majma'ah, Qassim (Ash Shimasiyah, Uyun al-Jiwa),
 *   Hail Province (Ash Shinan, Baqaa), Al Jawf (Dumat al-Jandal), Tabuk Province.
 *   Consistent with /routes/riyadh-to-hail (Buraidah ≈346 km; Hail ≈614 km), /routes/riyadh-to-neom
 *   (Riyadh → Tabuk via Hail 1,287 km / 13.9 h) and the Tabuk Airport page (central Riyadh ≈1,355–1,365 km).
 * Facts (Wikipedia, 1 Dec 2026): Tabuk is the capital of Tabuk Province, near the Jordan border.
 *   Tabuk Airport (Prince Sultan bin Abdulaziz, TUU) has direct flights from Riyadh (airline list includes flyadeal).
 *   Tayma: oasis in Tabuk Province, about 264 km south-east of Tabuk. Dumat al-Jandal: historic capital of Al Jawf.
 *
 * Wording rules (brief, 1 Dec 2026): quotation-based pricing; no fixed or all-inclusive price; no promised total
 * journey time; no scheduled or included rest stops; no overnight arrangements (owner: none offered); customers
 * can say which breaks they'd like; no claims about driver experience, tracking, guarantees or 24/7.
 */

export const RT_PATH = "/routes/riyadh-to-tabuk";
export const RT_REVIEWED = "2026-12-01";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const RT_PHOTOS = {
  hero: {
    src: "/images/tabuk/northern-desert-from-space.webp",
    alt: "Red sand dunes stretching in every direction around a small town and circular green farm fields, crossed by a single road, seen from the International Space Station",
    caption: "Dunes, farms and a lone road in northern Saudi Arabia, seen from the International Space Station",
    w: 1400,
    h: 728,
    credit: { title: "ISS064-E-6310 - View of Saudi Arabia", author: "NASA Johnson Space Center (ISS Expedition 64)", licence: "Public domain", source: commons("ISS064-E-6310 - View of Saudi Arabia.jpg") },
  },
  dumat: {
    src: "/images/tabuk/dumat-al-jandal-old-quarter.webp",
    alt: "Restored mud-brick houses and a tall stone watchtower in the old quarter of Dumat al-Jandal, with a minaret and the modern town behind",
    caption: "The old quarter of Dumat al-Jandal, near the northern road",
    w: 1400,
    h: 786,
    credit: { title: "Jouf castle", author: "Mjakhro", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: commons("Jouf castle.jpg") },
  },
  tayma: {
    src: "/images/tabuk/tayma-old-town-lane.webp",
    alt: "A narrow stone-paved lane between mud walls in the old town of Tayma, with tall date palms beyond",
    caption: "A lane in the old town of Tayma, on the western road",
    w: 1000,
    h: 533,
    credit: { title: "Old town of Tayma 2020", author: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("Old town of Tayma 2020.jpg") },
  },
};

/** Map labels (lon, lat). Lines come from OSRM geometry (1 Dec 2026). */
export const RT_MAP_PLACES = [
  { name: "Riyadh", lon: 46.6753, lat: 24.7136, anchor: "end" as const, dx: -10, dy: 5 },
  { name: "Buraidah", lon: 43.97, lat: 26.33, anchor: "start" as const, dx: 8, dy: 16 },
  { name: "Hail", lon: 41.69, lat: 27.52, anchor: "start" as const, dx: 8, dy: 16 },
  { name: "Dumat al-Jandal", lon: 39.87, lat: 29.81, anchor: "start" as const, dx: 10, dy: 0 },
  { name: "Tayma", lon: 38.55, lat: 27.63, anchor: "middle" as const, dx: 0, dy: 20 },
  { name: "Tabuk", lon: 36.5662, lat: 28.3835, anchor: "start" as const, dx: -4, dy: 22 },
];

export const RT = {
  h1: "Private Transfer from Riyadh to Tabuk",
  kicker: "Long-distance private transfer · Riyadh → Tabuk",
  summary:
    "A private car from your Riyadh address to your destination in Tabuk, about 1,285–1,355 km north-west by road through Qassim and the Hail region, with roughly 12½–14 hours of driving before breaks. Priced by quotation.",
  intro:
    "Tabuk is a long way north-west of the capital: a full day across Najd, Qassim and the northern deserts. A private car makes it one simple journey, from your door in Riyadh to your hotel or home in Tabuk, with your luggage in the boot and breaks when you want them.",
  facts: [
    { k: "Road distance", v: "≈1,285–1,355 km" },
    { k: "Driving time", v: "about 12½–14 hours" },
    { k: "Main road", v: "Highway 65 via Qassim and Hail" },
    { k: "Price", v: "By quotation" },
  ],
  glance: [
    { k: "Pickup", v: "Your Riyadh address" },
    { k: "Drop-off", v: "Your hotel, home or office in Tabuk" },
    { k: "Whole journey", v: "Longer than the driving time, once breaks are added" },
    { k: "Breaks", v: "Tell us the ones you'd like when you request a quotation" },
  ],
  stages: {
    heading: "How the journey unfolds",
    intro: "Distances from central Riyadh; times are driving only.",
    items: [
      { km: "0 km", title: "Leaving Riyadh", text: "Pickup at your address. The road heads north-west on Highway 65, past Thadiq and Al Majma'ah, out of the capital's region." },
      { km: "≈345 km", title: "Through Qassim", text: "After about 3½ hours of driving the highway reaches Buraidah, the main city of Qassim, among farms and palm groves." },
      { km: "≈610 km", title: "Into the Hail region", text: "Around the halfway mark, roughly 6 hours in, the road reaches the Hail region." },
      { km: "≈610–1,355 km", title: "North-west to Tabuk", text: "Here the road divides. One way runs north near Dumat al-Jandal, then west on Highway 80. The other heads west from Hail through the oasis of Tayma. Both reach Tabuk in a similar driving time." },
      { km: "Arrival", title: "Tabuk", text: "Drop-off at the hotel, home or office you confirmed in your quotation." },
    ],
  },
  roads: {
    heading: "Two roads north of Hail",
    intro: "Route planners split between them, and the difference in driving time is small.",
    items: [
      { name: "Northern road", via: "via Dumat al-Jandal and Highway 80", km: "≈1,350–1,355 km", time: "about 12½–14 hours", photo: "dumat" as const, text: "Slightly longer, passing close to Dumat al-Jandal in the Al Jawf region before turning west to Tabuk." },
      { name: "Western road", via: "via Hail and Tayma", km: "≈1,285–1,290 km", time: "about 13–14 hours", photo: "tayma" as const, text: "Shorter on the map, through Hail and west to the old oasis town of Tayma, then north-west into Tabuk." },
    ],
    note: "Which road suits your trip depends on the day, roadworks and any stop you'd like on the way. If you have a preference, mention it in your request.",
  },
  longRoad: {
    heading: "What a day on this road is like",
    paragraphs: [
      "Most of the drive is on long, straight desert highways. Between the larger towns there are stretches with few services, so breaks for fuel, food and prayer usually fall at Buraidah, around Hail and at the towns further north-west.",
      "The figures on this page are pure driving time. With breaks, traffic and road conditions the whole day is longer, so it's worth starting early. We don't promise an arrival time; your quotation sets out the plan for your departure.",
      "Tell us which breaks you'd like, for prayer, a meal or a rest, when you request a quotation. The driver can also stop when you ask on the way.",
    ],
  },
  suits: {
    heading: "Who this transfer suits",
    items: [
      { title: "Families", text: "Everyone, including children and older relatives, in one vehicle with room to stretch out." },
      { title: "Travellers with luggage", text: "Moving house, a long stay, or equipment that won't fit an airline allowance." },
      { title: "Groups", text: "Colleagues or relatives travelling together in a van or minibus on one booking." },
      { title: "People who'd rather not fly", text: "One door-to-door journey with no airport check-in or connection at either end." },
    ],
  },
  before: {
    heading: "Before you travel",
    items: [
      "Plan for a full day. Driving alone takes about 12½–14 hours, and breaks add to that.",
      "Give us the exact Tabuk address or hotel so the distance in your quotation is accurate.",
      "List the breaks you'd like, and any accessibility or child-seat needs, in your request.",
      "Keep medicines, water and snacks in the cabin rather than in the boot.",
      "This is one continuous journey on the day. Accommodation isn't part of the transfer.",
    ],
  },
  arrive: {
    heading: "Arriving in Tabuk",
    paragraphs: [
      "Tabuk is the capital of Tabuk Province in the country's north-west, not far from the Jordanian border. In the city you'll find Tabuk Castle and the restored station of the old Hejaz Railway.",
      "Many visitors use Tabuk as a base for AlUla to the south, the NEOM region and the Red Sea coast to the west, or the mountains of Jabal al-Lawz. Give us your exact address or hotel and we'll take you to the door.",
    ],
    links: [
      { href: "/taxi-service/tabuk", label: "Tabuk taxi service" },
      { href: "/routes/tabuk-to-alula", label: "Tabuk to AlUla" },
      { href: "/routes/tabuk-to-neom", label: "Tabuk to NEOM" },
    ],
  },
  fly: {
    heading: "Driving or flying?",
    intro: "Tabuk Airport (TUU) has direct flights from Riyadh, so it's worth comparing.",
    rows: [
      { k: "Best for", fly: "One or two people travelling light", drive: "Families, groups and anyone with a lot of luggage" },
      { k: "Door to door", fly: "Transfers needed to and from both airports", drive: "One vehicle from your Riyadh door to your Tabuk door" },
      { k: "Time", fly: "Much quicker in the air, plus check-in and airport transfers", drive: "A full day: about 12½–14 hours of driving before breaks" },
      { k: "Luggage", fly: "Your airline allowance", drive: "Whatever fits the vehicle you choose" },
    ],
    links: [
      { href: "/airport-transfer/tabuk-airport", label: "Tabuk Airport transfers" },
      { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers" },
    ],
  },
  ret: {
    heading: "Travelling back",
    text: "Heading from Tabuk to Riyadh? The same private transfer runs in the other direction.",
    href: "/routes/tabuk-to-riyadh",
    label: "Tabuk to Riyadh transfer",
  },
  steps: {
    heading: "How booking works",
    items: [
      { title: "Send your details", text: "Riyadh pickup, Tabuk destination, date, preferred departure time, passengers, bags and the breaks you'd like." },
      { title: "Receive a quotation", text: "With the price, a recommended vehicle and the plan for the day." },
      { title: "Confirm", text: "Nothing is booked until you confirm the quotation." },
      { title: "Travel", text: "One car and one driver from Riyadh to Tabuk." },
    ],
    note: "The confirmed quotation sets the price and explains what the service covers.",
  },
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  related: [
    { href: "/routes/riyadh-to-hail", label: "Riyadh to Hail" },
    { href: "/routes/riyadh-to-neom", label: "Riyadh to NEOM" },
    { href: "/routes/riyadh-to-alula", label: "Riyadh to AlUla" },
    { href: "/taxi-service/riyadh", label: "Riyadh taxi service" },
    { href: "/taxi-service/tabuk", label: "Tabuk taxi service" },
  ],
  cta: {
    heading: "Request Your Riyadh to Tabuk Quotation",
    text: "Send your Riyadh pickup, Tabuk destination, date and number of passengers, and we'll reply with a quotation.",
  },
};

export const RT_FAQS: Faq[] = [
  { question: "How far is Tabuk from Riyadh by road?", answer: "About 1,285–1,355 km from central Riyadh to central Tabuk. The figure depends on the road taken north of Hail and on your exact pickup and drop-off points." },
  { question: "How long is the drive from Riyadh to Tabuk?", answer: "About 12½–14 hours of driving before breaks. With stops for fuel, food and prayer, plus traffic and road conditions, the whole journey takes longer, so plan for a full day." },
  { question: "Which way does the road go?", answer: "North-west on Highway 65 through Qassim (Buraidah) to the Hail region. From there one road runs north near Dumat al-Jandal and west on Highway 80, and another goes west through Tayma; both reach Tabuk in a similar driving time." },
  { question: "Can we stop on the way?", answer: "Yes. Tell us the breaks you'd like when you request a quotation, and the driver can also stop when you ask during the journey." },
  { question: "Can the journey be split over two days?", answer: "This is one continuous journey on the day, and accommodation isn't part of the transfer. If you have special requirements, mention them in your request." },
  { question: "Is it better to drive or fly from Riyadh to Tabuk?", answer: "Flying is quicker for one or two people travelling light; Tabuk Airport has direct flights from Riyadh. Driving suits families, groups and anyone with a lot of luggage who wants one vehicle from door to door." },
  { question: "Which vehicle should we choose for such a long trip?", answer: "Choose by passengers and luggage. An SUV gives more room for up to five people, a van suits families and groups of up to nine, and a minibus suits larger groups." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "How is the price set?", answer: "Send your journey details and we reply with a quotation. The confirmed quotation sets the price and explains what the service covers." },
  { question: "Do you also drive from Tabuk to Riyadh?", answer: "Yes. The Tabuk to Riyadh transfer covers the return journey." },
];

export const RT_MAP_MAIN: [number, number][] = [[46.675,24.714],[46.668,24.72],[46.642,24.772],[46.615,24.825],[46.557,24.94],[46.488,25.076],[46.422,25.161],[46.329,25.236],[46.304,25.262],[46.241,25.326],[46.159,25.403],[46.026,25.485],[45.895,25.558],[45.791,25.614],[45.674,25.677],[45.601,25.726],[45.505,25.802],[45.405,25.861],[45.345,25.873],[45.295,25.903],[45.138,25.98],[45.063,26.022],[44.997,26.052],[44.92,26.046],[44.849,26.046],[44.786,26.061],[44.739,26.069],[44.655,26.086],[44.558,26.111],[44.486,26.128],[44.391,26.154],[44.304,26.178],[44.252,26.188],[44.173,26.192],[44.08,26.216],[44.033,26.216],[44.023,26.253],[44.012,26.271],[43.997,26.29],[43.984,26.311],[43.979,26.322],[43.969,26.334],[43.957,26.35],[43.946,26.36],[43.935,26.365],[43.911,26.376],[43.888,26.389],[43.812,26.43],[43.657,26.518],[43.516,26.605],[43.216,26.781],[43.042,26.884],[42.828,27.007],[42.631,27.119],[42.342,27.289],[42.123,27.432],[41.948,27.551],[41.791,27.651],[41.683,27.722],[41.618,27.781],[41.536,27.846],[41.474,27.869],[41.408,27.914],[41.346,27.924],[41.305,27.946],[41.263,28.01],[41.218,28.033],[41.144,28.036],[41.06,28.051],[40.994,28.068],[40.917,28.097],[40.873,28.136],[40.814,28.182],[40.784,28.234],[40.72,28.289],[40.656,28.322],[40.626,28.367],[40.551,28.414],[40.517,28.455],[40.477,28.504],[40.438,28.557],[40.399,28.599],[40.357,28.627],[40.322,28.686],[40.295,28.75],[40.254,28.833],[40.214,28.895],[40.184,28.959],[40.132,29.052],[40.092,29.116],[40.067,29.181],[40.03,29.243],[39.949,29.467],[39.84,29.643],[39.681,29.804],[39.635,29.813],[39.588,29.824],[39.537,29.821],[39.479,29.838],[39.38,29.85],[39.325,29.883],[39.261,29.869],[39.158,29.887],[39.045,29.892],[38.928,29.83],[38.903,29.79],[38.85,29.76],[38.736,29.66],[38.646,29.592],[38.606,29.517],[38.572,29.489],[38.533,29.436],[38.507,29.41],[38.374,29.39],[38.316,29.328],[38.217,29.236],[38.204,29.219],[38.161,29.162],[38.135,29.099],[38.093,29.029],[38.038,28.986],[37.967,28.916],[37.899,28.849],[37.866,28.811],[37.809,28.757],[37.721,28.664],[37.638,28.549],[37.614,28.518],[37.528,28.476],[37.433,28.48],[37.371,28.423],[37.288,28.399],[37.24,28.42],[37.206,28.435],[37.16,28.417],[37.096,28.402],[37.038,28.425],[36.879,28.401],[36.78,28.397],[36.68,28.413],[36.619,28.43],[36.598,28.414],[36.591,28.398],[36.576,28.396],[36.565,28.386],[36.566,28.384]];
export const RT_MAP_TAYMA: [number, number][] = [[46.675,24.714],[46.451,25.136],[46.155,25.406],[45.459,25.832],[44.997,26.052],[44.862,26.042],[44.033,26.216],[43.952,26.357],[42.332,27.297],[41.958,27.372],[41.691,27.483],[41.389,27.301],[41.023,27.32],[40.809,27.171],[40.542,27.108],[39.965,26.825],[39.512,26.817],[39.322,26.771],[38.938,26.815],[38.792,26.955],[38.786,27.187],[38.578,27.498],[38.55,27.63],[38.112,27.759],[37.913,28.011],[37.887,28.11],[37.617,28.517],[37.434,28.48],[37.305,28.394],[37.191,28.439],[37.131,28.4],[37.029,28.427],[36.847,28.387],[36.621,28.43],[36.566,28.384],[36.566,28.384]];
