import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";
import { D2B_PHOTOS } from "@/data/dammam-to-bahrain-route";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";

/**
 * Shared photos and schema mentions for the Dammam ↔ Al Khobar pair (rebuilt 13 Dec 2026):
 * data/dammam-to-khobar-route.ts and data/khobar-to-dammam-route.ts.
 *
 * PRICES: data/route-vehicle-fares.ts, both directions: sedan (Camry, up to 3) from SAR 200, Toyota Fortuner (up to 5)
 * from SAR 250. OWNER: 24/7; stops on request; drivers speak Arabic and Urdu.
 * Routing (OSRM, 13 Dec 2026; coordinates from OpenStreetMap Nominatim):
 *   Al Adamah, central Dammam (26.4327, 50.1017) → central Khobar, Al Khobar Al Shamaliyah (26.2911, 50.2143) 21.6 km 18 min
 *   → Khobar Water Tower, Corniche (26.3077, 50.2318) 22.2 km 19 min · → Al Aqrabiyah (26.2950, 50.1924) 21.7 km 18 min
 *   → Ar Rakah (26.3508, 50.2014) 15.8 km 16 min · → Ithra, Dhahran (26.3358, 50.1203) 14.4 km 14 min.
 *   Central Khobar → Al Adamah 21.0 km 17 min · → Dammam railway station (26.4097, 50.1263) 19.3 km 16 min
 *   → Ash Shati, Dammam Corniche (26.4742, 50.1211) 24.9 km 20 min · → Al Faisaliyah (26.3931, 50.0635) 23.0 km 21 min.
 *   Corniche to Corniche (Ash Shati ↔ Water Tower) 25–26 km, 23 min.
 * Times are for light traffic. Not claimed: fixed prices, same-day guarantees, regular/contract bookings, flight tracking.
 */

export const DK_PHOTOS = {
  waterTower: KHOBAR_PHOTOS.waterTower,
  lawns: KHOBAR_PHOTOS.lawns,
  skyline: KHOBAR_PHOTOS.skyline,
  ithra: KHOBAR_PHOTOS.ithra,
  causeway: KHOBAR_PHOTOS.causeway,
  fishermen: KHOBAR_PHOTOS.fishermen,
  marjan: D2B_PHOTOS.hero,
  dammam: BATHA_PHOTOS.dammam,
  airport: BATHA_PHOTOS.airport,
};
export type DkPk = keyof typeof DK_PHOTOS;

export const DK_PHOTOS_AR: typeof DK_PHOTOS = {
  waterTower: { ...DK_PHOTOS.waterTower, alt: "برج مياه الخبر الأبيض بقمته المقببة يرتفع فوق الأشجار على الكورنيش بجانب الخليج العربي", caption: "برج مياه الخبر على الكورنيش" },
  lawns: { ...DK_PHOTOS.lawns, alt: "عائلات تجلس على عشب إحدى حدائق كورنيش الخبر في ضوء العصر، والبحر خلف صف من الأشجار", caption: "عصرية على مسطحات كورنيش الخبر" },
  skyline: { ...DK_PHOTOS.skyline, alt: "أبراج مكاتب ومبانٍ مصرفية على شارع مزدحم في الخبر تحت سماء صافية", caption: "أبراج المكاتب في الخبر" },
  ithra: { ...DK_PHOTOS.ithra, alt: "صفوف من نوافير المياه في ساحة واسعة ضمن مركز إثراء في الظهران، مع أشجار نخيل وأعمدة إنارة", caption: "نوافير مركز إثراء في الظهران" },
  causeway: { ...DK_PHOTOS.causeway, alt: "جزء طويل من جسر الملك فهد يعبر مياه الخليج الزرقاء بين السعودية والبحرين", caption: "أحد مقاطع جسر الملك فهد" },
  fishermen: { ...DK_PHOTOS.fishermen, alt: "رجلان يصطادان من الصخور على كورنيش الخبر، وخلفهما أشجار نخيل ومبانٍ على الواجهة البحرية", caption: "الصيد من صخور الكورنيش" },
  marjan: { ...DK_PHOTOS.marjan, alt: "جزيرة المرجان على كورنيش الدمام عبر مياه زرقاء هادئة، ببرجها الأبيض الحلزوني وأشجار النخيل والمظلات الملونة على الشاطئ", caption: "جزيرة المرجان على كورنيش الدمام" },
  dammam: { ...DK_PHOTOS.dammam, alt: "رصيف تظلله الأشجار ومحلات تجارية في أحد شوارع وسط الدمام في صباح صافٍ", caption: "شارع في وسط الدمام" },
  airport: { ...DK_PHOTOS.airport, alt: "البهو الواسع لمبنى الركاب في مطار الملك فهد الدولي بالدمام، مع سلالم متحركة وحوض زهور", caption: "مبنى الركاب في مطار الملك فهد الدولي" },
};

export const DK_MENTIONS = [
  { "@type": "City", name: "Dammam", sameAs: "https://en.wikipedia.org/wiki/Dammam" },
  { "@type": "City", name: "Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
  { "@type": "City", name: "Dhahran", sameAs: "https://en.wikipedia.org/wiki/Dhahran" },
  { "@type": "Country", name: "Saudi Arabia", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia" },
  { "@type": "Place", name: "Eastern Province", sameAs: "https://en.wikipedia.org/wiki/Eastern_Province,_Saudi_Arabia" },
  { "@type": "Place", name: "Dammam metropolitan area", sameAs: "https://en.wikipedia.org/wiki/Dammam_metropolitan_area" },
  { "@type": "Place", name: "King Abdulaziz Center for World Culture (Ithra)", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_Center_for_World_Culture" },
  { "@type": "Place", name: "King Fahd Causeway", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_Causeway" },
  { "@type": "Airport", name: "King Fahd International Airport", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_International_Airport", iataCode: "DMM" },
  { "@type": "Organization", name: "Saudi Arabia Railways", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia_Railways" },
];
