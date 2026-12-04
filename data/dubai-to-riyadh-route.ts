import type { Faq } from "@/data/faqs";
import { HOFUF_PHOTOS } from "@/data/hofuf-city-page";
import { B2R_PHOTOS } from "@/data/bahrain-to-riyadh-route";
import { DUBAI_PHOTOS } from "@/data/riyadh-to-dubai-route";

/**
 * /routes/dubai-to-riyadh — copy for components/routes/DubaiRiyadhRouteView.tsx (report 109).
 *
 * Intent: "Dubai to Riyadh taxi / by road: price, pickup in Dubai, how long, entering Saudi Arabia, best time to leave."
 * Angle: "leaving the Emirates": pickups across Dubai, the westbound drive told in five photo chapters, entering
 * Saudi Arabia, the two roads into Riyadh, and when to set off. Fares, vehicles and inclusions are shared with
 * /routes/riyadh-to-dubai (owner: same fares both directions); the copy is written separately.
 *
 * OWNER-CONFIRMED (4 Dec 2026): pickups in Dubai with the same car and driver all the way to Riyadh; fares and
 * inclusions as on riyadh-to-dubai. 24/7, stops on request, no overnight stays, drivers speak Arabic and Urdu.
 * NOT published: flight tracking or name boards at DXB, border waiting times, guaranteed arrival times, visa help.
 *
 * Routing (OSRM, 4 Dec 2026), driving only, to central Riyadh: Downtown Dubai 1,057.2 km 634 min · Business Bay
 *   1,055.3 km 632 min · DXB T3 1,070.8 km 646 min · Deira 1,066.3 km 640 min · Jumeirah 1,046.3 km 626 min ·
 *   Palm Jumeirah 1,047.0 km 630 min · Dubai Marina 1,036.7 km 618 min · Jebel Ali / DWC area 1,037.5 km 632 min.
 *   From Downtown Dubai to RUH T2 1,051.4 km 633 min · KAFD 1,053.3 km 631 min · Olaya 1,057.7 km 634 min ·
 *   Diriyah 1,059.5 km 636 min · Diplomatic Quarter 1,067.4 km 640 min.
 *   OSRM's westbound road: E11 ≈454 km → border → Highway 95 north ≈128 km → roads via Al-Ahsa ≈170 km → Highway 40
 *   into Riyadh. The eastbound road via Haradh (Highway 10) measures ≈995 km; drivers may use either.
 */

export const X2R_PATH = "/routes/dubai-to-riyadh";
export const X2R_REVIEWED = "2026-12-04";

export const X2R_PHOTOS = {
  hero: DUBAI_PHOTOS.sunrise,
  creek: DUBAI_PHOTOS.creek,
  road: DUBAI_PHOTOS.road,
  mosque: DUBAI_PHOTOS.mosque,
  desert: DUBAI_PHOTOS.desert,
  ahsa: HOFUF_PHOTOS.palms,
  riyadh: B2R_PHOTOS.hero,
  night: {
    src: "/images/dubai/dubai-skyline-night-lights.webp",
    alt: "The Dubai skyline at night, with the lit Burj Khalifa on the right and the lights of the towers reflected in the water",
    caption: "Dubai at night: many travellers set off after dark",
    w: 1600, h: 1002,
    credit: { title: "Dubai skyscrapers at night 2011", author: "Michaelbibin", licence: "CC0 1.0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Dubai_skyscrapers_at_night_2011.jpg" },
  },
};

export const X2R = {
  h1: "Dubai to Riyadh Private Taxi",
  kicker: "UAE → Saudi Arabia · collected anywhere in Dubai",
  intro:
    "We collect you from your hotel, apartment or office in Dubai, or from Dubai International Airport, and drive you across the UAE–Saudi border to your door in Riyadh. One car, one driver, about 1,000 km, and you gain an hour on the clock on the way.",
  fareNote: "Same fares as the trip out: per car, one way, Dubai address to Riyadh address.",
  quick: [
    { k: "Distance", v: "≈1,000–1,060 km", s: "depending on the road into Riyadh" },
    { k: "Driving", v: "About 10–10½ h", s: "plus time at the border" },
    { k: "Border", v: "Al Ghuwaifat → Al Batha", s: "UAE exit, then Saudi entry" },
    { k: "Clocks", v: "−1 hour", s: "Saudi Arabia is an hour behind the UAE" },
    { k: "Fares", v: "From 3,500 SAR", s: "for the whole car" },
    { k: "Pickup", v: "Anywhere in Dubai", s: "homes, hotels, offices, DXB" },
  ],
  summary:
    "Dubai to Riyadh is roughly 1,000–1,060 km by road, about 10–10½ hours of driving, with time at the Al Ghuwaifat / Al Batha border on top. The car heads west from Dubai on the E11 through Abu Dhabi emirate, crosses into Saudi Arabia, then continues to Riyadh either through Haradh or north through Al-Ahsa. Private fares start from 3,500 SAR for a sedan, 3,800 SAR for a Toyota Fortuner and 4,500 SAR for a GMC Yukon or Tahoe, one way for the whole car, including fuel, tolls and the car's UAE insurance.",
  pickups: {
    heading: "Collected anywhere in Dubai",
    intro: "Road distance and driving time to central Riyadh, measured for this page. Border time is extra.",
    rows: [
      { name: "Dubai Marina and JBR", km: "≈1,037 km", time: "about 10¼ h" },
      { name: "Jebel Ali and Al Maktoum airport (DWC)", km: "≈1,038 km", time: "about 10½ h" },
      { name: "Jumeirah", km: "≈1,046 km", time: "about 10½ h" },
      { name: "Palm Jumeirah", km: "≈1,047 km", time: "about 10½ h" },
      { name: "Business Bay", km: "≈1,055 km", time: "about 10½ h" },
      { name: "Downtown Dubai", km: "≈1,057 km", time: "about 10½ h" },
      { name: "Deira", km: "≈1,066 km", time: "about 10¾ h" },
      { name: "Dubai International Airport (DXB)", km: "≈1,071 km", time: "about 10¾ h" },
    ],
    note: "Measured on the northern road through Al-Ahsa. On the road through Haradh the trip is around 60 km shorter. Pickups at DXB: the meeting point is confirmed with you when you book.",
    west: "Dubai Marina and Jebel Ali are the closest starts, because the road to Saudi Arabia leaves Dubai on that side.",
  },
  chapters: {
    heading: "Dubai to Riyadh in five chapters",
    intro: "A full day west, from the Gulf coast to the middle of the Arabian Peninsula.",
    items: [
      { n: "01", title: "Leaving Dubai", photo: "road" as const, text: "Your driver loads the bags and joins the E11, Sheikh Zayed Road, heading south-west. Past Jebel Ali the towers thin out quickly and the road runs towards Abu Dhabi emirate." },
      { n: "02", title: "Through Abu Dhabi emirate", photo: "mosque" as const, text: "The E11 skirts Abu Dhabi and carries on west along the coast for a few hundred kilometres. Want to see the Sheikh Zayed Grand Mosque, or stop for breakfast? Tell the driver: stops are whenever you ask." },
      { n: "03", title: "Al Ghuwaifat and Al Batha", photo: "desert" as const, text: "About 4½ hours from Dubai you reach the border. You leave the UAE at Al Ghuwaifat, then enter Saudi Arabia at Al Batha. Set your watch back an hour." },
      { n: "04", title: "Two roads to the capital", photo: "ahsa" as const, text: "From the border the driver takes one of two roads: west through Haradh, or north past the palm groves of Al-Ahsa to Highway 40. Both take about the same time; the driver picks based on the day." },
      { n: "05", title: "Arriving in Riyadh", photo: "riyadh" as const, text: "The last stretch brings you onto Riyadh's ring roads and on to your hotel, home, office or King Khalid International Airport." },
    ],
  },
  entry: {
    heading: "Entering Saudi Arabia by road",
    intro: "Two posts, a short drive apart: UAE exit at Al Ghuwaifat, then Saudi entry at Al Batha. Your driver stays with the car and goes through with you.",
    items: [
      { title: "Passport", text: "Valid for the whole trip, for every passenger, children included." },
      { title: "Saudi visa or entry permission", text: "GCC citizens usually travel on their national ID card. Residents of GCC countries may be able to apply for Saudi Arabia's eVisa online. Others need the visa that matches their nationality and purpose." },
      { title: "Saudi residents coming home", text: "A valid Iqama, and the exit/re-entry visa you left on." },
      { title: "Leaving the UAE", text: "UAE residents should check their residence visa covers the trip and their return." },
      { title: "Customs", text: "Check what you may bring into Saudi Arabia and declare anything required." },
    ],
    driver: "Your driver handles the car's papers, its insurance and any inspection, and shows you where to go. Passports, visas and entry permission stay each passenger's responsibility.",
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi visas)" },
      { href: "https://zatca.gov.sa/en/Pages/default.aspx", label: "ZATCA (Saudi customs)" },
      { href: "https://icp.gov.ae/en/", label: "ICP (UAE residence and exit)" },
    ],
    note: "Rules depend on nationality and residence and can change. Confirm yours with the official authorities before travelling. Waiting times at the border vary and nobody can promise them.",
  },
  timing: {
    heading: "When to leave Dubai",
    intro: "We work 24/7, so the start time is yours. Each has its trade-offs.",
    options: [
      { title: "Early morning", text: "Out of Dubai before the rush, the border in daylight, and Riyadh by evening. You gain an hour crossing into Saudi Arabia, so a 05:00 start can mean a late-afternoon arrival on the Saudi clock." },
      { title: "After work or overnight", text: "Cooler hours and quieter roads, with the chance to sleep in the back. You arrive in Riyadh in the morning. Make sure everyone is awake enough for the border." },
      { title: "Catching a flight from Riyadh", text: "Send us the departure time. We set the pickup with a wide margin for the border. Riyadh airport is running Terminals 1 and 2 since its October 2026 reopening, so check your terminal with the airline." },
    ],
  },
  dropoffs: {
    heading: "Where in Riyadh?",
    intro: "From Downtown Dubai to common destinations in Riyadh, measured for this page.",
    rows: [
      { name: "King Khalid International Airport (RUH)", km: "≈1,051 km", time: "about 10½ h" },
      { name: "King Abdullah Financial District (KAFD)", km: "≈1,053 km", time: "about 10½ h" },
      { name: "Olaya and the Kingdom Centre", km: "≈1,058 km", time: "about 10½ h" },
      { name: "Diriyah", km: "≈1,060 km", time: "about 10½ h" },
      { name: "Diplomatic Quarter", km: "≈1,067 km", time: "about 10¾ h" },
    ],
  },
  fly: {
    heading: "Why not just fly?",
    points: [
      { title: "If you're one person with a small bag", text: "Fly. DXB to RUH is about 2 hours in the air." },
      { title: "If you're a family of five", text: "One car fare instead of five tickets, no baggage limits and no taxi at Riyadh airport." },
      { title: "If you're moving house", text: "Everything goes in the car at your door in Dubai and comes out at your door in Riyadh." },
    ],
  },
  travellers: [
    { title: "Families going home", text: "Saudi families returning from a Dubai holiday with the shopping. Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
    { title: "New jobs in Riyadh", text: "Professionals relocating from the UAE to the capital, with a car's worth of belongings." },
    { title: "Visitors and groups", text: "Up to seven in a GMC Yukon, or a Sprinter for larger groups, all for one fare." },
  ],
  contact: {
    heading: "Talk to us before you set off",
    text: "Chat with us on WhatsApp 24/7, call us any time, and email us about anything: a pickup time, documents or what fits in which car.",
  },
  booking: {
    heading: "Booking a Dubai pickup",
    items: [
      { title: "Your Dubai pickup", text: "Hotel, building, office or DXB, plus the date and time." },
      { title: "Your Riyadh address", text: "Hotel, home, office or the airport." },
      { title: "The car", text: "Sedan, Fortuner or GMC from the fares above, or a larger car on request." },
      { title: "Confirmation", text: "Fare, car and pickup in writing, then the driver's details. Drivers speak Arabic and Urdu." },
    ],
  },
  cta: {
    heading: "Book Your Dubai to Riyadh Car",
    text: "Send your Dubai pickup, Riyadh address, travel day, the number of passengers and suitcases and the car you'd like. Sedan from 3,500 SAR, Fortuner from 3,800 SAR, GMC Yukon from 4,500 SAR, one way for the car; we confirm the exact fare before you travel.",
  },
};

export const X2R_FAQS: Faq[] = [
  { question: "How much is a taxi from Dubai to Riyadh?", answer: "A private sedan from Dubai to Riyadh starts from 3,500 SAR, a Toyota Fortuner from 3,800 SAR and a GMC Yukon or Chevrolet Tahoe from 4,500 SAR, one way for the whole car. We confirm the exact fare for your trip before you travel. The Cadillac Escalade, Hyundai Staria VIP, Mercedes S-Class and Mercedes Sprinter are quoted on request." },
  { question: "Are the fares the same as Riyadh to Dubai?", answer: "Yes. The Dubai to Riyadh starting fares are the same as the trip out, and they cover the whole car, not each passenger." },
  { question: "What's included in the Dubai to Riyadh fare?", answer: "The private car and driver all the way, fuel and road tolls, the car's UAE insurance and permits, help at the border with the car's papers and inspection, help with your luggage, and stops when you ask. Passenger visas and fees, meals, and unplanned detours or long waits are extra." },
  { question: "Where in Dubai can you pick me up?", answer: "Anywhere in Dubai: hotels, apartments and offices in Downtown, Business Bay, Dubai Marina, JBR, Jumeirah, Palm Jumeirah, Deira and Jebel Ali, or Dubai International Airport. Pickups in Abu Dhabi or Sharjah are quoted separately." },
  { question: "Can you collect me at Dubai International Airport?", answer: "Yes. DXB is one of our pickup points. The meeting point is confirmed with you when you book." },
  { question: "How far is Riyadh from Dubai by road?", answer: "Roughly 1,000–1,060 km, depending on your pickup in Dubai, your address in Riyadh and the road the driver takes after the border." },
  { question: "How long does the drive from Dubai to Riyadh take?", answer: "About 10–10½ hours of driving, plus the time at the border and any stops. Because Saudi Arabia is an hour behind the UAE, you gain an hour on the clock." },
  { question: "Which border do you cross from Dubai to Riyadh?", answer: "You leave the UAE at Al Ghuwaifat and enter Saudi Arabia at Al Batha, the only road crossing between the two countries, about 4½ hours' drive from Dubai." },
  { question: "What do I need to enter Saudi Arabia by road?", answer: "A valid passport and Saudi entry permission: GCC citizens usually use their national ID, residents of GCC countries may be able to get a Saudi eVisa online, and others need the right visa. Saudi residents need a valid Iqama and exit/re-entry visa. Check the official rules before you travel." },
  { question: "Do I stay in the same car across the border?", answer: "Yes. The same driver and car collect you in Dubai and take you to your address in Riyadh. There's no change of vehicle." },
  { question: "Can I leave Dubai at night?", answer: "Yes. We work 24/7. A night departure means cooler, quieter roads and a morning arrival in Riyadh." },
  { question: "Can you take me straight to Riyadh airport?", answer: "Yes. King Khalid International Airport is about 1,051 km from Downtown Dubai. Send your departure time and we'll set a pickup with a wide margin for the border." },
  { question: "Can we stop at the Sheikh Zayed Grand Mosque on the way?", answer: "Yes, if you'd like to. The E11 passes Abu Dhabi, and stops are whenever you ask. Tell us when you book so the timing allows for it." },
  { question: "Can I request child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "What languages do the drivers speak?", answer: "Our drivers speak Arabic and Urdu." },
  { question: "How do I contact you?", answer: "Chat with us on WhatsApp 24/7, call us any time on +966 53 901 3457, and email us about anything. You can also send the quote form on this page." },
];
