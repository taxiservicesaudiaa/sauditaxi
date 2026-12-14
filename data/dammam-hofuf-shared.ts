import { HOFUF_PHOTOS } from "@/data/hofuf-city-page";
import { DK_PHOTOS } from "@/data/dammam-khobar-shared";

/**
 * Shared photos, facts and schema mentions for the Dammam ↔ Hofuf pair (rebuilt 14 Dec 2026):
 * data/dammam-to-hofuf-route.ts and data/hofuf-to-dammam-route.ts.
 *
 * PRICES: data/route-vehicle-fares.ts, both directions: Toyota Fortuner (up to 5) from SAR 700. No sedan, van or
 * larger-car price is on the list, so those are "ask us". OWNER: 24/7; stops on request; no overnight stays; drivers
 * speak Arabic and Urdu.
 * Routing (OSRM, 14 Dec 2026; coordinates from OpenStreetMap Nominatim):
 *   Al Adamah, central Dammam (26.4327, 50.1017) → central Hofuf, Qasr Ibrahim (25.3789, 49.5868) 150.6 km 105 min;
 *   reverse 151.2 km 106 min. Road: Route 615 for ≈108 km, passing Abqaiq (Dammam → Abqaiq 83 km).
 *   Dammam → Al-Mubarraz (25.4100, 49.5808) 146.8 km 101 min · → Hofuf railway station (25.3866, 49.5686) 148.7 km
 *   102 min · → Jabal Al-Qarah (25.4095, 49.6879) 156.1 km 119 min · → Al-Ahsa International Airport (25.2908,
 *   49.4862) 168.3 km 114 min.
 *   To central Hofuf from: Ithra, Dhahran 142.4 km 102 min · Dammam railway station 149.0 km · central Khobar 151.3 km
 *   106 min · Dammam Corniche (Ash Shati) 154.6 km 109 min. Central Hofuf → King Fahd International Airport (26.4674,
 *   49.7989) 168.8 km 115 min.
 * Train: Saudi Arabia Railways' Riyadh–Dammam line stops at Hofuf; no times or fares stated.
 * Not claimed: the driver waiting during a day visit (book the return as a second ride), flight tracking, fixed prices,
 * opening hours of sites, sedan/van prices.
 */

export const DH_PHOTOS = {
  palms: HOFUF_PHOTOS.palms,
  palace: HOFUF_PHOTOS.palace,
  dome: HOFUF_PHOTOS.dome,
  souqGate: HOFUF_PHOTOS.souqGate,
  souqLane: HOFUF_PHOTOS.souqLane,
  qarah: HOFUF_PHOTOS.qarah,
  marjan: DK_PHOTOS.marjan,
  dammam: DK_PHOTOS.dammam,
  skyline: DK_PHOTOS.skyline,
  ithra: DK_PHOTOS.ithra,
  airport: DK_PHOTOS.airport,
};
export type DhPk = keyof typeof DH_PHOTOS;

export const DH_PHOTOS_AR: typeof DH_PHOTOS = {
  palms: { ...DH_PHOTOS.palms, alt: "أشجار نخيل طويلة ترتفع فوق سور مزرعة بجانب طريق في واحة الأحساء", caption: "نخيل واحة الأحساء" },
  palace: { ...DH_PHOTOS.palace, alt: "قصر إبراهيم في وسط الهفوف من الأعلى بمسجده ذي القبة البيضاء وأسواره الطينية وبرجه الدائري", caption: "قصر إبراهيم في وسط الهفوف" },
  dome: { ...DH_PHOTOS.dome, alt: "القبة البيضاء والمئذنة النحيلة ذات الشرفة الخشبية المنقوشة في قصر إبراهيم تحت سماء زرقاء", caption: "قبة مسجد قصر إبراهيم ومئذنته" },
  souqGate: { ...DH_PHOTOS.souqGate, alt: "الواجهة الشاحبة العالية لسوق القيصرية بنوافذها المقوسة ومشربياتها الخشبية ومدخلها المزخرف", caption: "إحدى بوابات سوق القيصرية" },
  souqLane: { ...DH_PHOTOS.souqLane, alt: "ممر مسقوف داخل سوق القيصرية تصطف فيه محلات القماش والبضائع التقليدية", caption: "داخل ممرات السوق المسقوفة" },
  qarah: { ...DH_PHOTOS.qarah, alt: "زوار يمشون في ممر بين جدران صخرية كلسية عالية في جبل القارة", caption: "ممر بين صخور جبل القارة" },
  marjan: { ...DH_PHOTOS.marjan, alt: "جزيرة المرجان على كورنيش الدمام عبر مياه زرقاء هادئة، ببرجها الأبيض الحلزوني وأشجار النخيل والمظلات الملونة على الشاطئ", caption: "جزيرة المرجان على كورنيش الدمام" },
  dammam: { ...DH_PHOTOS.dammam, alt: "رصيف تظلله الأشجار ومحلات تجارية في أحد شوارع وسط الدمام في صباح صافٍ", caption: "شارع في وسط الدمام" },
  skyline: { ...DH_PHOTOS.skyline, alt: "أبراج مكاتب ومبانٍ مصرفية على شارع مزدحم في الخبر تحت سماء صافية", caption: "أبراج المكاتب في الخبر" },
  ithra: { ...DH_PHOTOS.ithra, alt: "صفوف من نوافير المياه في ساحة واسعة ضمن مركز إثراء في الظهران، مع أشجار نخيل وأعمدة إنارة", caption: "نوافير مركز إثراء في الظهران" },
  airport: { ...DH_PHOTOS.airport, alt: "البهو الواسع لمبنى الركاب في مطار الملك فهد الدولي بالدمام، مع سلالم متحركة وحوض زهور", caption: "مبنى الركاب في مطار الملك فهد الدولي" },
};

export const DH_MENTIONS = [
  { "@type": "City", name: "Dammam", sameAs: "https://en.wikipedia.org/wiki/Dammam" },
  { "@type": "City", name: "Hofuf", sameAs: "https://en.wikipedia.org/wiki/Hofuf" },
  { "@type": "City", name: "Al-Mubarraz", sameAs: "https://en.wikipedia.org/wiki/Al-Mubarraz" },
  { "@type": "City", name: "Abqaiq", sameAs: "https://en.wikipedia.org/wiki/Abqaiq" },
  { "@type": "City", name: "Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
  { "@type": "Country", name: "Saudi Arabia", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia" },
  { "@type": "Place", name: "Eastern Province", sameAs: "https://en.wikipedia.org/wiki/Eastern_Province,_Saudi_Arabia" },
  { "@type": "Place", name: "Al-Ahsa Oasis", sameAs: "https://en.wikipedia.org/wiki/Al-Ahsa_Oasis" },
  { "@type": "Place", name: "Qasr Ibrahim", sameAs: "https://en.wikipedia.org/wiki/Qasr_Ibrahim" },
  { "@type": "Place", name: "Al-Qarah Mountain", sameAs: "https://en.wikipedia.org/wiki/Al-Qarah_Mountain_(Saudi_Arabia)" },
  { "@type": "Airport", name: "Al-Ahsa International Airport", sameAs: "https://en.wikipedia.org/wiki/Al-Ahsa_International_Airport", iataCode: "HOF" },
  { "@type": "Airport", name: "King Fahd International Airport", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_International_Airport", iataCode: "DMM" },
  { "@type": "Organization", name: "Saudi Arabia Railways", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia_Railways" },
];
