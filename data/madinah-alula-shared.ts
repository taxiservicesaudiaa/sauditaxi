import { TABUK_ALULA_PHOTOS } from "@/data/tabuk-to-alula-route";
import { TUU_PHOTOS } from "@/data/tabuk-airport-page";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { MED_AIRPORT_PHOTOS } from "@/data/madinah-airport-page";
import { MP } from "@/data/makkah-photos";

/**
 * Shared photos (with Arabic alt text) and facts for the Madinah ↔ AlUla pages rebuilt 13 Dec 2026:
 * /routes/madinah-to-alula, /routes/alula-to-madinah and /routes/alula-airport-to-madinah.
 *
 * PRICES: partner sheet "Madinah ⇄ AlUla": from SAR 800 by sedan (other cars "ask us"); airport = city, so AlUla
 * Airport → Madinah is the same (data/route-vehicle-fares.ts).
 * DISTANCES (13 Dec 2026), Prophet's Mosque (24.4672, 39.6112) to: AlUla town (26.6151, 37.9205) OSRM 339.4 km /
 *   Valhalla 346.6 km · AlUla Old Town 339.0 (OSRM) · AlUla International Airport (ULH, 26.4833, 38.1167) 323.9 / 333.6 ·
 *   Elephant Rock 337.2 / 344.3. Madinah Airport (MED) → AlUla town 350.1 / 352.4. ULH → AlUla town 31.3 / 31.4 km;
 *   AlUla town → Hegra 30.3 km (Valhalla). Road: north on the Madinah–Tabuk road (Highway 15), then north-west on long
 *   desert roads; Wadi al-Qura lies on the approach to AlUla.
 * DRIVING TIME: the owner's price list says 3 h 30 min (Madinah ⇄ AlUla); OSRM and Valhalla give 4¾–5 h with
 *   conservative rural speed profiles. Pages say "about 3½–4 hours of driving" and "plus stops".
 * Hegra is visited on ticketed tours booked through Experience AlUla (official). Not claimed: opening hours, tour
 *   prices, the driver waiting during visits, flight tracking or meet-and-greet at ULH/MED.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu.
 */

export const AL_PHOTOS = {
  valley: TABUK_ALULA_PHOTOS.valley,
  oldTown: TABUK_ALULA_PHOTOS.oldTown,
  elephant: TABUK_ALULA_PHOTOS.elephant,
  wadi: TABUK_ALULA_PHOTOS.wadi,
  station: TABUK_ALULA_PHOTOS.station,
  hegra: TUU_PHOTOS.hegra,
  plaza: MED_PHOTOS.plaza,
  aerial: MED_PHOTOS.aerial,
  quba: MED_PHOTOS.quba,
  uhud: MED_PHOTOS.uhud,
  gate: MP.nabawiGate,
  medAirport: MED_AIRPORT_PHOTOS.terminal,
  medDusk: MED_AIRPORT_PHOTOS.dusk,
};
export type AlPk = keyof typeof AL_PHOTOS;

export const AL_PHOTOS_AR: typeof AL_PHOTOS = {
  valley: { ...AL_PHOTOS.valley, alt: "وادي العلا من نقطة مشاهدة مرتفعة، مع بساتين النخيل ومباني البلدة بين جروف من الحجر الرملي الأحمر", caption: "وادي العلا من الأعلى" },
  oldTown: { ...AL_PHOTOS.oldTown, alt: "بيوت الطين وأزقة البلدة القديمة في العلا كما تبدو من القلعة، مع بساتين النخيل والجروف خلفها", caption: "البلدة القديمة في العلا من القلعة" },
  elephant: { ...AL_PHOTOS.elephant, alt: "جبل الفيل، تكوين ضخم من الحجر الرملي على شكل فيل يلامس خرطومه الرمل، قرب العلا", caption: "جبل الفيل" },
  wadi: { ...AL_PHOTOS.wadi, alt: "أبراج من الحجر الرملي المتآكل ترتفع فوق رمال ناعمة وأشجار سمر متفرقة في وادي عشار بالعلا", caption: "أبراج الحجر الرملي في وادي عشار، العلا" },
  station: { ...AL_PHOTOS.station, alt: "مبنى محطة سكة حديد الحجاز الحجري المرمم بسقفه المائل ومداخنه في الحِجر (مدائن صالح)", caption: "محطة سكة حديد الحجاز القديمة في الحِجر" },
  hegra: { ...AL_PHOTOS.hegra, alt: "قصر الفريد، المقبرة النبطية المنحوتة، قائمًا وحده على رمال متموجة في الحِجر قرب العلا", caption: "قصر الفريد في الحِجر قرب العلا" },
  plaza: { ...AL_PHOTOS.plaza, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
  aerial: { ...AL_PHOTOS.aerial, alt: "منظر مرتفع للمسجد النبوي والمنطقة المركزية في المدينة المنورة مع الفنادق والجبال في الخلفية", caption: "المسجد النبوي والمنطقة المركزية" },
  quba: { ...AL_PHOTOS.quba, alt: "جدران مسجد قباء البيضاء وقبابه ومآذنه العالية تحت سماء زرقاء", caption: "مسجد قباء" },
  uhud: { ...AL_PHOTOS.uhud, alt: "منحدرات جبل أحد الحمراء البنية فوق ساحة مرصوفة يسير فيها الزوار", caption: "جبل أحد" },
  gate: { ...AL_PHOTOS.gate, alt: "أحد أبواب المسجد النبوي تحت المظلات البيضاء الكبيرة، ويمر أمامه حاج بلباس أبيض", caption: "أحد أبواب المسجد النبوي، المدينة المنورة" },
  medAirport: { ...AL_PHOTOS.medAirport, alt: "واجهة مطار الأمير محمد بن عبدالعزيز الدولي في المدينة المنورة بمظلتها البيضاء على شكل سعف النخيل فوق واجهة زجاجية", caption: "مطار الأمير محمد بن عبدالعزيز الدولي (MED)" },
  medDusk: { ...AL_PHOTOS.medDusk, alt: "مطار المدينة المنورة عند الغسق: مظلة الصالة المضاءة ومسجد المطار بمئذنته الشبكية العالية", caption: "مطار المدينة المنورة عند الغسق" },
};

export const AL_EXPERIENCE = { href: "https://www.experiencealula.com", en: "Experience AlUla (official site)", ar: "Experience AlUla (الموقع الرسمي)" };

const W = "https://en.wikipedia.org/wiki/";
/** Schema mentions shared by the three pages. */
export const AL_MENTIONS = [
  { "@type": "City", name: "Medina", sameAs: `${W}Medina` },
  { "@type": "City", name: "AlUla", sameAs: `${W}Al-Ula` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
  { "@type": "Place", name: "Prophet's Mosque", sameAs: `${W}Prophet%27s_Mosque` },
  { "@type": "Place", name: "Hegra", sameAs: `${W}Hegra` },
  { "@type": "Place", name: "Elephant Rock", sameAs: `${W}Elephant_Rock_(Saudi_Arabia)` },
  { "@type": "Place", name: "Wadi al-Qura", sameAs: `${W}Wadi_al-Qura` },
  { "@type": "Place", name: "Hejaz railway", sameAs: `${W}Hejaz_railway` },
  { "@type": "Airport", name: "AlUla International Airport", iataCode: "ULH", sameAs: `${W}Al-Ula_International_Airport` },
  { "@type": "Airport", name: "Prince Mohammad bin Abdulaziz International Airport", iataCode: "MED", sameAs: `${W}Prince_Mohammad_bin_Abdulaziz_International_Airport` },
];
