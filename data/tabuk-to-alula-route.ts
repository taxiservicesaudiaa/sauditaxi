import type { Faq } from "@/data/faqs";
import { TUU_PHOTOS } from "@/data/tabuk-airport-page";

/**
 * /routes/tabuk-to-alula — copy for components/routes/TabukAlulaRouteView.tsx.
 *
 * Facts (checked 26 Nov 2026):
 * - Hejaz Railway: built 1900–1908 from Damascus to Madinah; the line reached
 *   Tabuk in 1906 and AlUla in 1907; Mada'in Salih (Hegra) was one of its larger
 *   stations (Wikipedia "Hejaz railway"; Wikipedia station list; Arab News;
 *   AramcoWorld 2026).
 * - Hegra (Al-Hijr / Mada'in Salih): Nabataean city with tombs cut into
 *   sandstone, 1st century BCE – 1st century CE; Saudi Arabia's first UNESCO
 *   World Heritage Site, 2008 (whc.unesco.org/en/list/1293).
 * - AlUla Old Town, Elephant Rock (Jabal AlFil), Jabal Ikmah and Dadan are on
 *   the Royal Commission for AlUla's landmark list (rcu.gov.sa).
 * - Tabuk is in Tabuk Province; AlUla is in Madinah Province.
 * - Routing (OSRM / Valhalla, with alternatives; endpoints from Nominatim;
 *   central Tabuk 28.4013, 36.5670 → AlUla town 26.5589, 37.9597):
 *   highway route via Route 15 (Tabuk–Madinah road) then Route 70:
 *     OSRM 455 km / 353 min; Valhalla 498 km / 362 min;
 *   more direct roads: Valhalla 303 km / 342 min and 344 km / 371 min;
 *     OSRM 364 km / 358 min.
 *   To the Old Town 294–487 km, 335–364 min; Hegra 271–485 km, 322–358 min;
 *   Elephant Rock 295–473 km, 334–366 min. Reverse AlUla → Tabuk: 309–497 km,
 *   351–378 min. Every option is about 5½–6¼ hours of driving.
 *   Published: "about 300–460 km depending on the road", "about 5½–6 hours".
 * - Vehicles: data/vehicles.ts.
 * - Not claimed: fixed or all-inclusive prices, 24/7, free or unpriced stops,
 *   waiting, drivers' road knowledge, rest-stop facilities, road conditions,
 *   sightseeing, guides, tickets or transport between attractions.
 */

export const TABUK_ALULA_PATH = "/routes/tabuk-to-alula";
export const TABUK_ALULA_REVIEWED = "2026-11-26";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type AlulaPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const L = {
  by2: ["CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  bysa4: ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
} as const;
const cr = (author: string, lic: readonly [string, string], file: string): Credit => ({
  title: file.replace(/\.(jpe?g|png)$/i, ""),
  author,
  licence: lic[0],
  licenceUrl: lic[1],
  source: commons(file),
});

export const TABUK_ALULA_PHOTOS = {
  valley: {
    src: "/images/alula/alula-valley-above.webp",
    alt: "The AlUla valley seen from a high viewpoint, with palm groves and town buildings between red sandstone cliffs",
    caption: "The AlUla valley from above",
    w: 1600, h: 1067,
    credit: cr("Sammy Six", L.by2, "Al Ula (6748577917).jpg"),
  },
  track1906: {
    src: "/images/alula/hejaz-railway-tabuk-1906.webp",
    alt: "Black-and-white photograph of workers laying Hejaz Railway track across flat desert near Tabuk in 1906",
    caption: "Laying Hejaz Railway track near Tabuk, 1906",
    w: 1536, h: 1014,
    credit: { title: "Hejaz Rail track laying near Tabuk 1906", author: "Bernhard Moritz", licence: "Public domain", source: commons("Hejaz Rail track laying near Tabuk 1906.jpg") },
  },
  station: {
    src: "/images/alula/hejaz-railway-station-hegra.webp",
    alt: "The restored stone Hejaz Railway station building with a pitched roof and chimneys at Hegra (Mada'in Salih)",
    caption: "The old Hejaz Railway station at Hegra",
    w: 1600, h: 1067,
    credit: cr("Richard Mortel", L.by2, "Hijaz Railway Station at Madain Salih, Saudi Arabia (4).jpg"),
  },
  wadi: {
    src: "/images/alula/wadi-ashar.webp",
    alt: "Tall weathered sandstone rock towers rising above soft sand and scattered acacia trees in Wadi Ashar, AlUla",
    caption: "Sandstone towers in Wadi Ashar, AlUla",
    w: 1600, h: 1200,
    credit: cr("Uhooep", L.bysa4, "Wadi Ashar in Al-'Ula.jpg"),
  },
  oldTown: {
    src: "/images/alula/alula-old-town.webp",
    alt: "The mud-brick houses and lanes of AlUla Old Town seen from the fort, with palm groves and cliffs behind",
    caption: "AlUla Old Town from the fort",
    w: 1280, h: 960,
    credit: cr("Richard Mortel", L.by2, "Al-Ula Old Town 2021.jpg"),
  },
  elephant: {
    src: "/images/alula/elephant-rock.webp",
    alt: "Elephant Rock, a huge sandstone formation shaped like an elephant with its trunk touching the sand, near AlUla",
    caption: "Elephant Rock (Jabal AlFil)",
    w: 1600, h: 1067,
    credit: cr("Richard Mortel", L.by2, "Elephant Rock 2020.jpg"),
  },
  hegra: TUU_PHOTOS.hegra,
  tabuk: TUU_PHOTOS.castle,
} satisfies Record<string, AlulaPhoto>;

export const TABUK_ALULA = {
  hero: {
    kicker: "Tabuk Province → Madinah Province",
    h1: "Private Transfer from Tabuk to AlUla",
    intro:
      "Travelling from Tabuk to AlUla? Request a private road transfer through the landscapes of north-western Saudi Arabia. Share your pickup location, AlUla destination and travel details to receive a quotation before confirming your journey.",
  },
  facts: [
    { k: "Distance", v: "≈300–460 km, by road taken" },
    { k: "Driving time", v: "About 5½–6 hours" },
    { k: "Journey type", v: "Private intercity road transfer" },
  ],

  glance: {
    heading: "The journey at a glance",
    answer:
      "Tabuk to AlUla is a private road journey of about 300–460 km, depending on the road taken, and usually about 5½–6 hours of driving before any stops. Every transfer is arranged by quotation.",
    note: "Estimates from two routing services, from central Tabuk to AlUla town. The actual time depends on the road, traffic, weather and any stops you request.",
    steps: [
      { title: "Leave Tabuk", text: "Collection from your hotel, home or office in Tabuk.", photo: "tabuk" as const },
      { title: "South through the north-west", text: "Several hours across open desert and rocky country between the two provinces.", photo: "wadi" as const },
      { title: "Arrive in AlUla", text: "Drop-off at your hotel, resort or address in AlUla.", photo: "valley" as const },
    ],
  },

  why: {
    heading: "Why travel from Tabuk to AlUla?",
    paragraphs: [
      "Tabuk and AlUla are two of the anchors of north-western Saudi Arabia. Tabuk is the regional city and airport; AlUla, to the south in Madinah Province, is the oasis valley around Hegra, the Kingdom's first UNESCO World Heritage Site.",
      "The two have been linked for a long time. In 1906 the Hejaz Railway reached Tabuk on its way from Damascus to Madinah, and a year later it arrived at AlUla, with one of its larger stations at Hegra. The trains have long gone, but the old station still stands near the tombs.",
    ],
    travellers: [
      { title: "Northwest itineraries", text: "Visitors combining Tabuk, NEOM and AlUla on one trip." },
      { title: "Heritage and culture", text: "Travellers heading for Hegra, the Old Town and AlUla's rock-art sites." },
      { title: "Families and small groups", text: "One vehicle for everyone, with room for luggage." },
      { title: "Longer Saudi journeys", text: "Travellers continuing from AlUla towards Madinah or Riyadh." },
    ],
  },

  road: {
    heading: "The road journey through north-western Saudi Arabia",
    paragraphs: [
      "There is more than one way to drive between the two. The main highway option heads south from Tabuk on Route 15, the Tabuk–Madinah road, before turning west on Route 70 for AlUla; more direct roads cut across the country and are shorter in distance. Routing services give a similar driving time of about 5½–6 hours either way, and the road for your journey is confirmed with you.",
      "Much of the drive crosses wide, open desert and rocky country. As you approach AlUla the land changes to the red and ochre sandstone the valley is known for: cliffs, towers and isolated outcrops shaped by wind and sand.",
    ],
    imageNote: "The photographs show the region and AlUla itself, not specific points on the road.",
  },

  arrival: {
    heading: "Arriving in AlUla",
    intro:
      "AlUla is a green oasis valley between sandstone cliffs, with a history that runs from the ancient kingdoms of Dadan and the Nabataeans to the mud-brick Old Town. Give us the name of your hotel or the address you are going to when you request a quotation.",
    places: [
      { name: "AlUla Old Town", text: "A historic town of mud-brick houses and narrow lanes, below the fort.", photo: "oldTown" as const },
      { name: "Hegra", text: "The Nabataean city of tombs cut into sandstone, north of the town; UNESCO-listed in 2008.", photo: "hegra" as const },
      { name: "Elephant Rock", text: "Jabal AlFil, a sandstone formation that looks like an elephant, north-east of the town.", photo: "elephant" as const },
    ],
    note:
      "The transfer takes you to your AlUla destination. It does not include sightseeing, guided visits, entry tickets or transport between attractions; some AlUla sites are visited only on booked tours, so check arrangements with each site before you travel.",
    links: [
      { href: "/taxi-service/alula", label: "Private transfers in AlUla" },
      { href: "/blog/alula-travel-guide-2026", label: "AlUla travel guide" },
    ],
  },

  suits: {
    heading: "Who this journey suits",
    items: [
      { title: "Heritage and leisure travellers", text: "A direct private journey to your AlUla hotel, so you arrive ready to explore." },
      { title: "Families and groups", text: "Everyone together in one vehicle, sized to your passengers and bags." },
      { title: "Tabuk, NEOM and AlUla", text: "Plan each leg of a north-west trip, from the airport or NEOM to AlUla." },
      { title: "Onward journeys", text: "Continue from AlUla to Madinah, Riyadh or back to Tabuk." },
    ],
  },

  vehicles: {
    heading: "Vehicle and luggage considerations",
    intro:
      "The right vehicle depends on how many people are travelling, the number and size of your bags, and any special luggage, such as camera equipment, or child seats. Tell us these in your request, and the vehicle is confirmed in your quotation, subject to availability.",
    childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
  },

  ret: {
    heading: "Planning the return journey",
    text:
      "Heading back north after your stay? The AlUla to Tabuk transfer runs the same corridor in reverse. You can request it at the same time as your outward journey, or separately later.",
    link: { href: "/routes/alula-to-tabuk", label: "AlUla to Tabuk transfer" },
  },

  related: {
    heading: "Related journeys",
    items: [
      { href: "/airport-transfer/tabuk-airport", name: "Tabuk Airport transfers", text: "Arriving by air? Transfers from Tabuk Regional Airport (TUU)." },
      { href: "/routes/tabuk-to-neom", name: "Tabuk to NEOM", text: "West from Tabuk towards the NEOM region." },
      { href: "/routes/tabuk-to-madinah", name: "Tabuk to Madinah", text: "South to the holy city." },
      { href: "/routes/riyadh-to-alula", name: "Riyadh to AlUla", text: "From the capital to AlUla." },
    ],
    cities: [
      { href: "/taxi-service/tabuk", label: "Private transfers in Tabuk" },
      { href: "/taxi-service/alula", label: "Private transfers in AlUla" },
    ],
  },

  booking: {
    heading: "How to request your transfer",
    steps: [
      { title: "Your Tabuk pickup", text: "Your hotel, home or office in Tabuk." },
      { title: "AlUla destination and date", text: "Where in AlUla you are going, with your travel date and time." },
      { title: "Your quotation", text: "Receive and review the quotation and suggested vehicle." },
      { title: "Confirm", text: "Confirm your arrangements before you travel." },
    ],
    form: {
      dropoffPlaceholder: "Your hotel, resort or address in AlUla",
      messagePlaceholder: "Luggage details, any stops you would like, child seats",
    },
  },

  final: {
    heading: "Planning Your Journey from Tabuk to AlUla?",
    text: "Send your pickup point, AlUla destination, travel date and number of passengers, and we will reply with a quotation.",
  },
};

export const TABUK_ALULA_FAQS: Faq[] = [
  { question: "How far is AlUla from Tabuk?", answer: "About 300–460 km by road, depending on the road taken. The main highway route via the Tabuk–Madinah road is the longer one in distance." },
  { question: "How long does the drive from Tabuk to AlUla take?", answer: "Usually about 5½–6 hours of driving from central Tabuk to AlUla town, before any stops. Traffic, weather and the road taken can change this." },
  { question: "Can I be collected from my Tabuk hotel?", answer: "Yes. Give us your hotel, home or office address in Tabuk as the pickup when you request a quotation." },
  { question: "Can I request a specific hotel or resort in AlUla?", answer: "Yes. Give the name or address of your hotel or resort, and the transfer is quoted to that destination." },
  { question: "Can I travel from Tabuk to AlUla with my family?", answer: "Yes. Tell us how many passengers and bags you have, and a suitable vehicle is confirmed in your quotation." },
  { question: "Can I request a child seat?", answer: "Yes. Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Can I combine Tabuk, NEOM and AlUla in one itinerary?", answer: "Yes. Send the order of your journeys and dates, for example Tabuk Airport to NEOM and later NEOM or Tabuk to AlUla, and each leg is quoted." },
  { question: "Can I request a stop during the journey?", answer: "Yes. Mention any stops you would like in your request, and they are discussed and confirmed in your quotation." },
  { question: "Can I arrange the return transfer from AlUla to Tabuk?", answer: "Yes. Request the AlUla to Tabuk transfer with your outward journey or separately, with your AlUla pickup address and date." },
  { question: "What information is needed to receive a quotation?", answer: "Your Tabuk pickup, AlUla destination, travel date and time, number of passengers and bags, and any stops or child seats." },
];
