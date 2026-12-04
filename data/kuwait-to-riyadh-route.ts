import type { Faq } from "@/data/faqs";
import { KUWAIT_PHOTOS } from "@/data/riyadh-to-kuwait-route";
import { B2R_PHOTOS } from "@/data/bahrain-to-riyadh-route";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";

/**
 * /routes/kuwait-city-to-riyadh — copy for components/routes/KuwaitRiyadhRouteView.tsx (report 110).
 * Fare, inclusions and Kuwait photos come from data/riyadh-to-kuwait-route.ts.
 *
 * Intent: "Kuwait to Riyadh by car / taxi: price, how long, can you pick me up in Salmiya / Fahaheel / the airport,
 * what do I need to enter Saudi Arabia?"
 * Angle: the start: pickups across Kuwait with the measured distance from each, the drive as kilometre markers,
 * entering Saudi Arabia, and where in Riyadh. Kept distinct from /routes/riyadh-to-kuwait-city.
 *
 * OWNER-CONFIRMED (4 Dec 2026): Kuwait → Riyadh in the same car from the Kuwait address. Fare and inclusions as on
 * the Riyadh → Kuwait page. See that file for routing sources.
 */

export const K2R_PATH = "/routes/kuwait-city-to-riyadh";
export const K2R_REVIEWED = "2026-12-04";

export const K2R_PHOTOS = {
  hero: KUWAIT_PHOTOS.liberation,
  marina: KUWAIT_PHOTOS.marina,
  salmiya: KUWAIT_PHOTOS.salmiya,
  mosque: KUWAIT_PHOTOS.mosque,
  mubarakiya: KUWAIT_PHOTOS.mubarakiya,
  gulfRoad: KUWAIT_PHOTOS.gulfRoad,
  highway40: KUWAIT_PHOTOS.highway40,
  riyadh: B2R_PHOTOS.hero,
  kafd: RIYADH_PHOTOS.kafd,
};

export const K2R = {
  h1: "Kuwait to Riyadh Private Taxi",
  kicker: "Kuwait → Saudi Arabia · door to door",
  intro:
    "Collected from your home, hotel or office anywhere in Kuwait and driven to your door in Riyadh, in one SUV with one driver. About 700–715 km, one border, and from 300 KD for the whole car, paid at the end.",
  answers: [
    { q: "How far?", a: "About 714 km", d: "Kuwait City to central Riyadh. From Fahaheel or Mangaf it's about 680 km." },
    { q: "How long?", a: "About 7½ h driving", d: "Add the border and your stops: plan for 9–10 hours door to door." },
    { q: "How much?", a: "From 300 KD", d: "About 3,650 SAR for the whole car, up to 7 passengers, fuel, tolls and insurance included." },
  ],
  summary:
    "Kuwait to Riyadh is about 714 km by road from Kuwait City, and roughly 7½ hours of driving plus the border. You leave Kuwait at Nuwaiseeb and enter Saudi Arabia at Al Khafji, about 105 km into the trip, then drive south through the Eastern Province desert and west on Highway 40 into Riyadh. A private GMC Yukon or Chevrolet Tahoe for up to 7 passengers costs from 300 KD (about 3,650 SAR) one way, and you pay the driver in KD or riyals when you arrive.",
  pickups: {
    heading: "Collected anywhere in Kuwait",
    intro: "Tell us the address and we collect you there. These are the measured road distances to central Riyadh.",
    rows: [
      { area: "Fahaheel", km: "678.8 km", time: "about 7¼ h" },
      { area: "Mangaf", km: "679.4 km", time: "about 7¼ h" },
      { area: "Salwa", km: "701.1 km", time: "about 7½ h" },
      { area: "Salmiya", km: "705.7 km", time: "about 7½ h" },
      { area: "Jabriya", km: "707.8 km", time: "about 7½ h" },
      { area: "Jahra", km: "709.0 km", time: "about 7¾ h" },
      { area: "Kuwait International Airport (KWI)", km: "709.3 km", time: "about 7½ h" },
      { area: "Kuwait City", km: "714.2 km", time: "about 7½ h" },
    ],
    note: "Driving time only, from OSRM road routing. The border and your stops come on top.",
  },
  markers: {
    heading: "The drive, kilometre by kilometre",
    intro: "Counted from Kuwait City. Your numbers shift a little depending on where you're collected.",
    items: [
      { km: "0", title: "Your door in Kuwait", text: "The driver loads the bags and you head south on Route 40, past Ahmadi, Fahaheel and Mangaf.", photo: "gulfRoad" as const },
      { km: "≈105", title: "Nuwaiseeb, then Al Khafji", text: "Kuwaiti exit control, a short drive, then Saudi entry at Al Khafji. Your driver handles the car's papers at both." },
      { km: "≈250", title: "South along the coast to Al Nairyah", text: "Highway 95 follows the Gulf past Al Khafji, then the road turns inland through Al Nairyah. A good place to stop for lunch or prayer." },
      { km: "≈445", title: "Onto Highway 40", text: "You join the Dammam–Riyadh highway for the last 256 km, with service stations along the way.", photo: "highway40" as const },
      { km: "≈714", title: "Your door in Riyadh", text: "Bags unloaded at your home, hotel or office, or at the airport for a flight.", photo: "riyadh" as const },
    ],
  },
  entry: {
    heading: "Entering Saudi Arabia by road",
    intro: "Check this for every passenger before you book, children included.",
    items: [
      { title: "Passport and Saudi visa", text: "A valid passport and any Saudi visa your nationality needs. GCC citizens usually travel on their national ID." },
      { title: "Kuwait residents", text: "A valid Kuwait residency, so you can leave and come back without trouble." },
      { title: "Saudi residents going home", text: "Your Iqama, and the exit/re-entry visa you left on." },
      { title: "Customs", text: "Declare anything that needs declaring, and keep medicines in their original packs with the prescription." },
    ],
    driver: ["Has the car's registration and cross-border insurance ready", "Deals with the car's checks at Nuwaiseeb and Al Khafji", "Tells you which queue to join", "Waits at no charge if the border is slow"],
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi Arabia's official visa platform)" },
      { href: "https://zatca.gov.sa/en/Pages/default.aspx", label: "ZATCA (Saudi customs)" },
    ],
  },
  fare: {
    heading: "Fares from 300 KD, paid when you arrive",
    intro: "No deposit is needed to see the fare. We confirm the exact fare for your trip before you travel, and you pay the driver at the end.",
  },
  dropoffs: {
    heading: "Where in Riyadh?",
    intro: "Measured from Kuwait City.",
    items: [
      { area: "Olaya and the city centre", km: "≈715 km" },
      { area: "King Abdullah Financial District (KAFD)", km: "≈710 km" },
      { area: "King Khalid International Airport (RUH), Terminals 1 and 2", km: "≈708 km" },
      { area: "Diplomatic Quarter", km: "≈724 km" },
      { area: "Diriyah", km: "≈717 km" },
    ],
    note: "Catching a flight from RUH? Tell us the flight time and we'll set the pickup time in Kuwait with plenty of room for the border.",
  },
  fly: {
    heading: "Why not just fly?",
    text: "The flight from Kuwait to Riyadh is about 1 h 20 min, and for one person travelling light it's usually the quicker choice. The car makes more sense for a family or group, with a lot of luggage, or going between two addresses neither of which is near an airport: one fare for up to seven people, no check-in, and no taxi at either end.",
  },
  contact: {
    heading: "WhatsApp, call or email",
    text: "Chat with us on WhatsApp 24/7, call us any time, and email us about anything.",
  },
  good: [
    { title: "Stops whenever you ask", text: "Prayer, food or a stretch. We don't arrange overnight stays." },
    { title: "Child seats", text: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
    { title: "Drivers", text: "Our drivers speak Arabic and Urdu." },
  ],
  cta: {
    heading: "Book Kuwait to Riyadh",
    text: "Send your Kuwait pickup address, your Riyadh destination and the date. We confirm the car and the time on WhatsApp or by email.",
  },
};

export const K2R_FAQS: Faq[] = [
  { question: "How much is a private car from Kuwait to Riyadh?", answer: "From 300 KD (about 3,650 SAR) one way for a GMC Yukon or Chevrolet Tahoe, for up to 7 passengers. Fuel, tolls and the car's cross-border insurance are included, and we confirm the exact fare before you travel." },
  { question: "Do you pick up from Salmiya, Fahaheel or Jahra?", answer: "Yes. We collect you from your address anywhere in Kuwait, including Kuwait City, Salmiya, Jabriya, Salwa, Fahaheel, Mangaf, Jahra and Kuwait International Airport." },
  { question: "How long is the drive from Kuwait to Riyadh?", answer: "About 7½ hours of driving from Kuwait City, a little less from Fahaheel or Mangaf. With the border and stops, most people should plan for 9 to 10 hours door to door." },
  { question: "Where do we cross into Saudi Arabia?", answer: "You leave Kuwait at Nuwaiseeb and enter Saudi Arabia at Al Khafji, about 105 km south of Kuwait City." },
  { question: "Is it the same car all the way?", answer: "Yes. The car and driver that collect you in Kuwait take you to your door in Riyadh." },
  { question: "How do I pay?", answer: "You pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals." },
  { question: "Is waiting at the border charged?", answer: "No. If the border is slow, your driver waits with you at no extra charge." },
  { question: "What do I need to enter Saudi Arabia by road?", answer: "A valid passport and any Saudi visa your nationality needs; GCC citizens usually use their national ID. Saudi residents need their Iqama and exit/re-entry visa. Check every passenger's documents before you travel." },
  { question: "Can you drop me at Riyadh airport?", answer: "Yes. We drop at King Khalid International Airport (RUH), about 708 km from Kuwait City. Tell us your flight time so we can set the pickup time with room for the border." },
  { question: "Can I book a different car?", answer: "The GMC Yukon or Tahoe is our standard car on this route. Other cars are available on request; ask and we'll tell you what's possible for your date." },
  { question: "Is there a time difference between Kuwait and Riyadh?", answer: "No. Both are on UTC+3." },
  { question: "Can I book at night or on Friday?", answer: "Yes. We take bookings 24/7. Chat with us on WhatsApp 24/7, call us any time, and email us about anything." },
];
