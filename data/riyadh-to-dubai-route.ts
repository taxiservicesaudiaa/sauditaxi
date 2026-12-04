import type { Faq } from "@/data/faqs";
import { UAE_PHOTO } from "@/data/uae-border-page";

/**
 * /routes/riyadh-to-dubai — copy for components/routes/RiyadhDubaiRouteView.tsx (report 109).
 * Shared fares, vehicles and Dubai photos are exported here and reused by /routes/dubai-to-riyadh.
 *
 * Intent: "Riyadh to Dubai taxi / by car: price, how long, which border, what documents, is it worth it vs flying?"
 * Angle: "the halfway line": about 540 km in Saudi Arabia, the Al Batha / Al Ghuwaifat border, about 450 km in the
 * UAE, and the clock going forward an hour. Kept distinct from /routes/dubai-to-riyadh (pickups across Dubai, chapters
 * of the westbound drive, Saudi entry, two roads into Riyadh).
 *
 * OWNER-CONFIRMED (4 Dec 2026): same car and driver all the way from Riyadh into Dubai (and Dubai pickups for the
 * return); fares per vehicle, one way, same both directions: Sedan 3,500 SAR (3–4 pax), Toyota Fortuner 3,800 SAR
 * (5–6 pax), GMC Yukon/Tahoe 4,500 SAR (6–7 pax); Escalade, Staria VIP, S-Class, Sprinter on request, with the
 * reference page's seat and bag figures. Included: fuel and road tolls, the vehicle's UAE insurance and permits,
 * vehicle-side border help (car papers, inspection, which queue), luggage help. Also: 24/7, stops on request, no
 * overnight stays, drivers speak Arabic and Urdu, child-seat sentence, RUH pickups for long-distance trips.
 * NOT published: border waiting times, guaranteed arrival times, passenger visa help, name boards, flight tracking
 * at RUH or DXB, free waiting, English-speaking drivers, licensing.
 *
 * Routing (OSRM, 4 Dec 2026), driving only: central Riyadh → Downtown Dubai 995.3 km 625 min; → Business Bay 994.5 km
 *   623 min; → DXB T3 1,010.5 km 639 min; → Deira 1,006.2 km 634 min; → Jumeirah (Burj Al Arab) 986.8 km 619 min;
 *   → Palm Jumeirah 986.2 km 621 min; → Dubai Marina 976.4 km 612 min; → Al Maktoum airport (DWC) 973.1 km 619 min;
 *   → Abu Dhabi Corniche 903.8 km 575 min; → Sharjah centre 1,017.4 km 645 min.
 *   Road sequence: Highway 65 south ≈78 km → Highway 10 east via Haradh ≈437 km → Al Batha (≈540–560 km from central
 *   Riyadh, ≈7 h 10 min) → E11 ≈452 km through Abu Dhabi emirate to Dubai (≈4 h 40 min from the border).
 * Flights: RUH–DXB nonstop about 1 h 55 min–2 h 10 min (flightroutes, idealo, Emirates schedules; Dec 2026).
 * Time zones: Saudi Arabia UTC+3, UAE UTC+4 (no daylight saving in either).
 */

export const R2X_PATH = "/routes/riyadh-to-dubai";
export const R2X_REVIEWED = "2026-12-04";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const BY2 = { licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/" };
const BYSA3 = { licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
const BYSA4 = { licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const CC0 = { licence: "CC0 1.0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };

/** Dubai and UAE photos (Wikimedia Commons), shared by both Riyadh⇄Dubai pages. Credited on /image-credits. */
export const DUBAI_PHOTOS = {
  downtownAerial: {
    src: "/images/dubai/downtown-dubai-burj-khalifa-aerial.webp",
    alt: "Aerial view of Downtown Dubai in daylight, with the Burj Khalifa rising far above the surrounding towers and low-rise districts in the foreground",
    caption: "Downtown Dubai and the Burj Khalifa from the air",
    w: 1600, h: 662,
    credit: { title: "Dubai Skyline mit Burj Khalifa (cropped)", author: "Tim Reckmann", ...BYSA3, source: commons("Dubai Skyline mit Burj Khalifa (cropped).jpg") },
  },
  marina: {
    src: "/images/dubai/dubai-marina-towers.webp",
    alt: "The tall residential towers of Dubai Marina clustered by the water at dusk, including the twisting Cayan Tower",
    caption: "Dubai Marina",
    w: 1600, h: 1067,
    credit: { title: "Dubai Marina Skyline", author: "Norlando Pobre", ...BY2, source: commons("Dubai Marina Skyline.jpg") },
  },
  businessBay: {
    src: "/images/dubai/business-bay-water-canal-sunset.webp",
    alt: "The Dubai Water Canal beside Business Bay at sunset, with office towers on the left and boats on the calm water",
    caption: "The Dubai Water Canal at Business Bay",
    w: 1600, h: 1024,
    credit: { title: "Dubai Water Canal Business Bay", author: "Iwona Rege", ...BYSA4, source: commons("Dubai Water Canal Business Bay.jpg") },
  },
  dxb: {
    src: "/images/dubai/dxb-terminal-3-concourse.webp",
    alt: "The long, bright concourse of Terminal 3 at Dubai International Airport, with a curved glass roof, palm trees and shopfronts",
    caption: "Terminal 3, Dubai International Airport (DXB)",
    w: 1600, h: 1067,
    credit: { title: "DXB Terminal 3 in early morning", author: "Skatebiker", ...BYSA4, source: commons("DXB Terminal 3 in early morning.jpg") },
  },
  jumeirah: {
    src: "/images/dubai/jumeirah-burj-al-arab-night.webp",
    alt: "The sail-shaped Burj Al Arab lit up at night, seen across a hotel pool lined with palm trees in Jumeirah",
    caption: "Jumeirah, with the Burj Al Arab beyond",
    w: 1600, h: 1063,
    credit: { title: "Burj Al-Arab (13996844503)", author: "Marco Becerra", ...BY2, source: commons("Burj Al-Arab (13996844503).jpg") },
  },
  sunrise: {
    src: "/images/dubai/dubai-skyline-burj-khalifa-sunrise.webp",
    alt: "The Dubai skyline in silhouette under a dramatic sky, with the Burj Khalifa in the middle and rays of light breaking through the clouds",
    caption: "Dubai's skyline at first light",
    w: 1600, h: 1068,
    credit: { title: "Burj Khalifa (worlds tallest building) and the Dubai skyline (25781049892)", author: "imran shahabuddin", ...BY2, source: commons("Burj Khalifa (worlds tallest building) and the Dubai skyline (25781049892).jpg") },
  },
  creek: {
    src: "/images/dubai/dubai-creek-deira-from-bur-dubai.webp",
    alt: "Dubai Creek on a sunny day, looking across the water from Bur Dubai to the towers of Deira, with small boats on the creek",
    caption: "Dubai Creek, looking across to Deira",
    w: 1600, h: 1067,
    credit: { title: "Dubai Creek from Bur Dubai (5374118618)", author: "McKay Savage", ...BY2, source: commons("Dubai Creek from Bur Dubai (5374118618).jpg") },
  },
  road: {
    src: "/images/dubai/dubai-sheikh-zayed-road-traffic.webp",
    alt: "A wide multi-lane highway in Dubai lined with tall towers, with cars driving under a curved flyover",
    caption: "On the road out of Dubai",
    w: 1600, h: 900,
    credit: { title: "Dubai Road 2013", author: "Steven Lek", ...BYSA4, source: commons("Dubai Road 2013.JPG") },
  },
  mosque: {
    src: "/images/dubai/abu-dhabi-sheikh-zayed-mosque-night.webp",
    alt: "The white arches and domes of the Sheikh Zayed Grand Mosque in Abu Dhabi lit up at night and reflected in a pool",
    caption: "The Sheikh Zayed Grand Mosque, Abu Dhabi",
    w: 1600, h: 1063,
    credit: { title: "Sheikh Zayed Grand Mosque At Night", author: "HasselbladWhisperer", ...CC0, source: commons("Sheikh Zayed Grand Mosque At Night.jpg") },
  },
  desert: UAE_PHOTO,
};

/** Owner-confirmed starting fares (4 Dec 2026): per vehicle, one way, the same in both directions. Always shown as "from" (owner, 5 Dec 2026). */
export const DUBAI_FARES = [
  { id: "sedan", name: "Sedan", eg: "Toyota Camry or similar", price: "From 3,500 SAR", amount: "3500", pax: "3–4 passengers", bags: "2 large suitcases", note: "For a couple or a small family travelling light." },
  { id: "fortuner", name: "Toyota Fortuner", eg: "Mid-size SUV", price: "From 3,800 SAR", amount: "3800", pax: "5–6 passengers", bags: "3–4 suitcases", note: "Room for a family and more luggage than a sedan." },
  { id: "gmc", name: "GMC Yukon / Chevrolet Tahoe", eg: "Full-size SUV", price: "From 4,500 SAR", amount: "4500", pax: "6–7 passengers", bags: "4–5 suitcases", note: "The most space for a long day: the usual family choice." },
];
export const DUBAI_ON_REQUEST = [
  { name: "Cadillac Escalade", pax: "Up to 7 passengers", bags: "Up to 4 suitcases" },
  { name: "Hyundai Staria VIP", pax: "Up to 7 passengers", bags: "Up to 4 suitcases" },
  { name: "Mercedes S-Class", pax: "Up to 3 passengers", bags: "2 suitcases" },
  { name: "Mercedes Sprinter", pax: "Larger groups", bags: "Depends on the seating layout" },
];
export const DUBAI_INCLUDED = [
  "The private vehicle you choose, for you alone",
  "One driver for the whole journey, across the border",
  "Fuel and road tolls",
  "The vehicle's UAE insurance and permits",
  "Help at the border with the car's papers and inspection",
  "Help loading and unloading your luggage",
  "Stops for prayer, food and rest whenever you ask",
];
export const DUBAI_NOT_INCLUDED = [
  "Passenger passports, visas and any immigration fees",
  "Meals and drinks on the way",
  "Detours or long waits that weren't agreed when you booked",
];

export const R2X = {
  h1: "Riyadh to Dubai Taxi by Road",
  kicker: "Saudi Arabia → UAE · private car, one driver",
  intro:
    "A private car and driver from your door in Riyadh to your address in Dubai, about 1,000 km in one long day. The same car crosses the Saudi–UAE border at Al Batha and Al Ghuwaifat with you, so there is no change of vehicle, no airport and no second taxi at the end.",
  summary:
    "Riyadh to Dubai is about 995 km by road from central Riyadh to Downtown Dubai, roughly 980–1,010 km depending on where you are collected and dropped. Driving takes about 10 hours; time at the border is extra, so most people should plan on 12–14 hours door to door. The road runs south-east from Riyadh past Al Kharj and Haradh to the Al Batha border, then along the E11 through Abu Dhabi emirate to Dubai. A private sedan costs from 3,500 SAR, a Toyota Fortuner from 3,800 SAR and a GMC Yukon from 4,500 SAR, one way for the whole car, with fuel, tolls and the car's UAE insurance included.",
  stats: [
    { k: "By road", v: "≈995 km", s: "central Riyadh to Downtown Dubai" },
    { k: "Driving", v: "About 10 h", s: "plus time at the border" },
    { k: "Border", v: "Al Batha → Al Ghuwaifat", s: "Saudi exit, then UAE entry" },
    { k: "Clocks", v: "+1 hour", s: "UAE time is an hour ahead" },
  ],
  halves: {
    heading: "Two countries, one car",
    intro: "Measured on the road, the border sits a little past halfway. Everything before it is Saudi desert highway; everything after is the UAE's coast road.",
    saudi: {
      label: "Saudi Arabia",
      km: 545,
      range: "≈540–560 km · about 7 hours",
      stops: ["Riyadh pickup", "Highway 65 south past Al Kharj", "Highway 10 east through Haradh", "Long desert run to the border"],
    },
    uae: {
      label: "United Arab Emirates",
      km: 450,
      range: "≈450 km · about 4½ hours",
      stops: ["Al Ghuwaifat entry", "E11 east through Abu Dhabi emirate", "Past Abu Dhabi city", "Into Dubai to your address"],
    },
  },
  day: {
    heading: "An example day, clock by clock",
    intro: "This is how one day on the road could look if you leave Riyadh at 05:00. The border is the part nobody can time exactly; this example allows about an hour there.",
    steps: [
      { t: "05:00", zone: "Riyadh time", title: "Collected at your door", text: "Your driver loads the bags and you set off while the city is still quiet." },
      { t: "06:00", zone: "Riyadh time", title: "Past Al Kharj", text: "The road turns south-east out of the capital region." },
      { t: "08:00", zone: "Riyadh time", title: "Haradh, a first proper break", text: "Breakfast, prayer or a stretch. Stop for as long as you need." },
      { t: "13:00", zone: "Riyadh time", title: "Al Batha, leaving Saudi Arabia", text: "Saudi passport control and the car's exit checks." },
      { t: "15:00", zone: "UAE time", title: "Al Ghuwaifat, into the UAE", text: "UAE immigration and the car's entry checks. Clocks go forward one hour here." },
      { t: "17:30", zone: "UAE time", title: "Abu Dhabi emirate", text: "The E11 follows the coast east. A last stop if you want one." },
      { t: "20:00", zone: "UAE time", title: "Your door in Dubai", text: "Bags unloaded at your hotel, home or office." },
    ],
    note: "An example only: your times depend on when you leave, how many stops you make and how long the border takes on the day. We don't arrange overnight stays.",
  },
  border: {
    heading: "Crossing at Al Batha and Al Ghuwaifat",
    intro: "This is the only road crossing between Saudi Arabia and the UAE. It is two separate posts a short drive apart: you leave Saudi Arabia first, then enter the UAE.",
    steps: [
      { title: "Al Batha: leaving Saudi Arabia", text: "Everyone goes through Saudi passport control, where exit permission is checked. The car's registration and exit papers are checked at the same time." },
      { title: "Al Ghuwaifat: entering the UAE", text: "UAE immigration checks each passport and entry permission. The car needs valid UAE insurance and may be inspected before it continues." },
    ],
    driver: ["Carries the car's registration and exit papers", "Has the car's UAE insurance and permits ready", "Handles the vehicle inspection", "Shows you which queue to join, and in what order", "Waits for you and drives on to Dubai"],
    you: ["Your passport and any UAE visa", "For Saudi residents: a valid Iqama and an exit/re-entry visa if you're coming back", "Everyone's documents, children included, in a bag inside the car, not in the boot"],
    note: "Waiting times at the border change with the day and the hour, and nobody can promise how long processing takes. Weekends and public holidays are usually busier.",
    sources: [
      { href: "https://www.absher.sa", label: "Absher (Saudi exit/re-entry visas)" },
      { href: "https://icp.gov.ae/en/", label: "ICP (UAE visas and entry)" },
      { href: "https://www.gdrfad.gov.ae/en", label: "GDRFA Dubai" },
    ],
  },
  docs: {
    heading: "Documents checklist",
    intro: "Check this for every passenger before you book, children included.",
    items: [
      { title: "Valid passport", text: "Check the expiry date well ahead of the trip." },
      { title: "UAE entry permission", text: "A UAE visa if your nationality needs one. GCC citizens usually travel on their national ID card." },
      { title: "Saudi Iqama", text: "For residents of Saudi Arabia, valid for the whole trip." },
      { title: "Exit/re-entry visa", text: "For Saudi residents who plan to come back, issued through Absher." },
    ],
    disclaimer: "Immigration rules depend on nationality and residence, and they change. Confirm your own eligibility with the official Saudi and UAE authorities; we can't give visa advice.",
  },
  dropoffs: {
    heading: "Where in Dubai?",
    intro: "Road distance and driving time from central Riyadh, measured for this page. Border time is extra.",
    places: [
      { name: "Downtown Dubai", km: "≈995 km", time: "about 10½ h", photo: "downtownAerial" as const },
      { name: "Business Bay", km: "≈995 km", time: "about 10½ h", photo: "businessBay" as const },
      { name: "Dubai Marina", km: "≈976 km", time: "about 10¼ h", photo: "marina" as const },
      { name: "Jumeirah and Palm Jumeirah", km: "≈986 km", time: "about 10¼ h", photo: "jumeirah" as const },
      { name: "Dubai International Airport (DXB)", km: "≈1,011 km", time: "about 10¾ h", photo: "dxb" as const },
    ],
    more: [
      { name: "Deira", km: "≈1,006 km", time: "about 10½ h" },
      { name: "Al Maktoum International (DWC)", km: "≈973 km", time: "about 10¼ h" },
      { name: "Abu Dhabi Corniche (on the way)", km: "≈904 km", time: "about 9½ h" },
      { name: "Sharjah", km: "≈1,017 km", time: "about 10¾ h" },
    ],
    note: "The fares on this page are for a Riyadh pickup and a Dubai drop-off. Abu Dhabi, Sharjah and other places are quoted separately.",
  },
  airport: {
    heading: "Flights at either end",
    items: [
      { title: "Landing at Riyadh airport", text: "We collect at King Khalid International Airport (RUH) for long-distance trips like this one. The meeting point is confirmed with you when you book. Riyadh airport is running Terminals 1 and 2 since its October 2026 reopening." },
      { title: "Flying out of Dubai", text: "Going straight to Dubai International (DXB) for a flight? Send us the departure time. Because border waits vary, we plan the pickup with a wide margin rather than to the minute." },
    ],
  },
  compare: {
    heading: "Drive or fly to Dubai?",
    intro: "Flying is faster, and we won't pretend otherwise: about 2 hours in the air. The road takes a full day, but it goes from one front door to the other.",
    rows: [
      { k: "Door to door", car: "Yes, one car", air: "No: a transfer at each end" },
      { k: "Check-in and security", car: "None", air: "Yes, at RUH" },
      { k: "Departure time", car: "Whenever you choose, 24/7", air: "The flight schedule" },
      { k: "Luggage", car: "As much as the car holds", air: "The airline's allowance" },
      { k: "Price for a family of five", car: "One fare for the car", air: "Five tickets, plus taxis" },
      { k: "Total time", car: "A full day on the road", air: "Much shorter" },
    ],
  },
  travellers: {
    heading: "Who drives instead of flying",
    items: [
      { title: "Families", text: "One car, everyone's bags and stops whenever the children need them. Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
      { title: "People relocating", text: "Moving between Riyadh and Dubai with more than an airline allows: bags loaded once and unloaded once." },
      { title: "Groups and colleagues", text: "Up to seven in a GMC Yukon for one fare, or a Sprinter for bigger groups." },
      { title: "Business and executive travel", text: "Calls and work on the way, or the S-Class on request, from a Riyadh office to a Dubai meeting." },
    ],
  },
  contact: {
    heading: "Ask us anything, any time",
    text: "Chat with us on WhatsApp 24/7, call us any time, and email us about anything: fares, documents, a return trip or a change of plan.",
  },
  booking: {
    heading: "How to book",
    items: [
      { title: "Send the trip", text: "Your Riyadh pickup, the Dubai address, the date and the time you'd like to leave." },
      { title: "Choose the car", text: "Sedan, Fortuner or GMC at the fares above, or ask about the larger and premium cars." },
      { title: "Confirm", text: "You get the car, fare and pickup time in writing, then the driver's details before the trip." },
      { title: "Travel", text: "One driver from your door to your Dubai address. Drivers speak Arabic and Urdu." },
    ],
  },
  cta: {
    heading: "Book Your Riyadh to Dubai Car",
    text: "Send your Riyadh pickup, Dubai address, travel day, the number of passengers and suitcases, and the car you'd like. Sedan from 3,500 SAR, Fortuner from 3,800 SAR, GMC Yukon from 4,500 SAR, one way for the car; we confirm the exact fare before you travel.",
  },
};

export const R2X_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to Dubai?", answer: "A private sedan from Riyadh to Dubai starts from 3,500 SAR, a Toyota Fortuner from 3,800 SAR and a GMC Yukon or Chevrolet Tahoe from 4,500 SAR, one way for the whole car. We confirm the exact fare for your trip before you travel. The Cadillac Escalade, Hyundai Staria VIP, Mercedes S-Class and Mercedes Sprinter are quoted on request." },
  { question: "Is the fare per person or per car?", answer: "Per car. Everyone travelling together pays one fare, as long as the passengers and suitcases fit the vehicle you choose." },
  { question: "What does the fare include?", answer: "The private car and driver for the whole trip, fuel and road tolls, the car's UAE insurance and permits, help at the border with the car's papers and inspection, help with your luggage, and stops whenever you ask. Passenger visas and fees, meals, and unplanned detours or long waits are not included." },
  { question: "How far is Dubai from Riyadh by road?", answer: "About 995 km from central Riyadh to Downtown Dubai. Depending on your pickup and drop-off it is roughly 980–1,010 km." },
  { question: "How long does it take to drive from Riyadh to Dubai?", answer: "About 10 hours of driving. Add the time at the border, which changes from day to day, plus your stops: most people should plan on 12–14 hours door to door." },
  { question: "Which border do you cross between Saudi Arabia and the UAE?", answer: "Al Batha on the Saudi side and Al Ghuwaifat on the UAE side. It is the only road crossing between the two countries, about 540–560 km from central Riyadh." },
  { question: "Do I change cars at the border?", answer: "No. The same driver and car collect you in Riyadh, cross the border with you and take you to your address in Dubai." },
  { question: "What documents do I need to go from Riyadh to Dubai by car?", answer: "A valid passport and permission to enter the UAE (a visa if your nationality needs one; GCC citizens usually use their national ID). Saudi residents also need a valid Iqama and, if they're coming back, an exit/re-entry visa. Rules change, so confirm your own requirements with the official authorities before you travel." },
  { question: "Does the time change between Riyadh and Dubai?", answer: "Yes. The UAE is one hour ahead of Saudi Arabia, so clocks go forward an hour when you cross into the UAE." },
  { question: "Is it better to drive or fly from Riyadh to Dubai?", answer: "Flying takes about 2 hours in the air and suits solo travellers in a hurry. Driving takes a full day but goes door to door with no check-in, no baggage allowance and one fare for the whole car, which suits families, groups and people with a lot of luggage." },
  { question: "Can you take me to Dubai International Airport?", answer: "Yes. DXB is about 1,011 km from central Riyadh. Send your flight's departure time and we plan the pickup with a wide margin for the border." },
  { question: "Can you pick me up at Riyadh airport?", answer: "Yes. King Khalid International Airport (RUH) is one of our pickup points for long-distance trips. The meeting point is confirmed with you when you book." },
  { question: "Can I book the return trip from Dubai to Riyadh?", answer: "Yes. Dubai to Riyadh is the same one-car service at the same starting fares: sedan from 3,500 SAR, Fortuner from 3,800 SAR and GMC Yukon from 4,500 SAR." },
  { question: "Will the driver stop on the way?", answer: "Yes, whenever you ask, for prayer, food or rest. Haradh and the service areas on the UAE side are common stops. We don't arrange overnight stays." },
  { question: "Can I request child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "What languages do the drivers speak?", answer: "Our drivers speak Arabic and Urdu." },
  { question: "How do I contact you?", answer: "Chat with us on WhatsApp 24/7, call us any time on +966 53 901 3457, and email us about anything. You can also send the quote form on this page." },
];
