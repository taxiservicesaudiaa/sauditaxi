import type { Faq } from "@/data/faqs";
import type { LongRouteContent } from "@/components/routes/LongDistanceRouteView";
import { RIYADH_HAIL, RIYADH_HAIL_FAQS } from "@/data/riyadh-to-hail-route";
import { RIYADH_QASSIM, RIYADH_QASSIM_FAQS, RIYADH_QASSIM_PATH, RIYADH_QASSIM_REVIEWED } from "@/data/riyadh-to-qassim-route";
import { JUBAIL_RIYADH, JUBAIL_RIYADH_FAQS, JUBAIL_RIYADH_PATH, JUBAIL_RIYADH_REVIEWED } from "@/data/jubail-to-riyadh-route";
import { DMM_ABQAIQ, DMM_ABQAIQ_FAQS, DMM_ABQAIQ_PATH, DMM_ABQAIQ_REVIEWED } from "@/data/dammam-airport-to-abqaiq-route";
import { NEOM, NEOM_FAQS, NEOM_PATH, NEOM_REVIEWED } from "@/data/riyadh-to-neom-route";
import { ABHA, ABHA_FAQS, ABHA_PATH, ABHA_REVIEWED, PHOTOS as ABHA_PHOTOS } from "@/data/riyadh-to-abha-route";
import { TAIF, TAIF_FAQS, TAIF_PATH, TAIF_PHOTOS, TAIF_REVIEWED } from "@/data/jeddah-to-taif-route";
import { YANBU, YANBU_FAQS, YANBU_PATH, YANBU_PHOTOS, YANBU_REVIEWED } from "@/data/riyadh-to-yanbu-route";
import { JUBAIL_DAMMAM, JUBAIL_DAMMAM_FAQS, JUBAIL_DAMMAM_PATH, JUBAIL_DAMMAM_PHOTOS, JUBAIL_DAMMAM_REVIEWED } from "@/data/jubail-to-dammam-route";
import { DAMMAM_KHAFJI, DAMMAM_KHAFJI_FAQS, DAMMAM_KHAFJI_PATH, DAMMAM_KHAFJI_REVIEWED } from "@/data/dammam-to-al-khafji-route";
import { TABUK_ALULA, TABUK_ALULA_FAQS, TABUK_ALULA_PATH, TABUK_ALULA_PHOTOS, TABUK_ALULA_REVIEWED } from "@/data/tabuk-to-alula-route";
import { BATHA, BATHA_FAQS, BATHA_PATH, BATHA_PHOTOS, BATHA_POINTS, BATHA_REVIEWED } from "@/data/dammam-to-al-batha-route";
import { JEDDAH_TO_MAKKAH, JEDDAH_TO_MAKKAH_FAQS, MAKKAH_TO_JEDDAH, MAKKAH_TO_JEDDAH_FAQS, MAKKAH_TO_JED, MAKKAH_TO_JED_FAQS, JM_REVIEWED, MJ_REVIEWED } from "@/data/makkah-pages/jeddah-makkah-routes";
import { MP as MAKKAH_P } from "@/data/makkah-photos";
import { RUH_JED, RUH_JED_FAQS, RUH_JED_PATH, RUH_JED_REVIEWED } from "@/data/riyadh-airport-to-jeddah-route";
import { RM, RM_FAQS, RM_PATH, RM_REVIEWED } from "@/data/riyadh-to-madinah-route";
import { JMD, JMD_FAQS, JMD_PATH, JMD_REVIEWED } from "@/data/jeddah-to-madinah-route";
import { BAH, BAH_FAQS, BAH_PATH, BAH_PHOTOS, BAH_REVIEWED } from "@/data/bahrain-airport-to-dammam-route";
import { RB, RB_FAQS, RB_PATH, RB_PHOTOS, RB_REVIEWED } from "@/data/riyadh-to-bahrain-route";
import { KB, KB_FAQS, KB_PATH, KB_PHOTOS, KB_REVIEWED } from "@/data/khobar-to-bahrain-route";
import { RT, RT_FAQS, RT_PATH, RT_PHOTOS, RT_REVIEWED } from "@/data/riyadh-to-tabuk-route";
import { RAR, RAR_FAQS, RAR_PATH, RAR_PHOTOS, RAR_REVIEWED } from "@/data/riyadh-airport-to-riyadh-route";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { MAKKAH_TO_MADINAH, MAKKAH_TO_MADINAH_FAQS, MADINAH_TO_MAKKAH, MADINAH_TO_MAKKAH_FAQS, MM_REVIEWED } from "@/data/makkah-pages/makkah-madinah-routes";
import { MAKKAH_TO_TAIF, MAKKAH_TO_TAIF_FAQS, TAIF_TO_MAKKAH, TAIF_TO_MAKKAH_FAQS, TIF_TO_MAKKAH, TIF_TO_MAKKAH_FAQS, TR_REVIEWED } from "@/data/makkah-pages/taif-riyadh-routes";
import { RMC_PHOTOS, RMC_REVIEWED } from "@/data/riyadh-makkah/shared";
import { RMK, RMK_FAQS, RMK_PATH } from "@/data/riyadh-makkah/riyadh-to-makkah";
import { RAM, RAM_FAQS, RAM_PATH } from "@/data/riyadh-makkah/riyadh-airport-to-makkah";
import { MKR, MKR_FAQS, MKR_PATH } from "@/data/riyadh-makkah/makkah-to-riyadh";
import { MAKKAH_TO_ABHA, MAKKAH_TO_ABHA_FAQS, MAKKAH_TO_ALULA, MAKKAH_TO_ALULA_FAQS, MAKKAH_TO_KAEC, MAKKAH_TO_KAEC_FAQS, MAKKAH_TO_YANBU, MAKKAH_TO_YANBU_FAQS, PORT_TO_MAKKAH, PORT_TO_MAKKAH_FAQS, MAKKAH_TO_PORT, MAKKAH_TO_PORT_FAQS, LR_REVIEWED, MAKKAH_TO_DAMMAM, MAKKAH_TO_DAMMAM_FAQS } from "@/data/makkah-pages/makkah-long-routes";

/**
 * Hand-written route pages that render their own layout instead of the shared
 * route templates. Each has its own content file and, per the owner's
 * direction, its own visual design:
 *   "default"     → components/routes/LongDistanceRouteView.tsx (makkah-to-dammam)
 *   "riyadh-hail" → components/routes/RiyadhHailRouteView.tsx
 *   "khafji"      → components/routes/DammamKhafjiRouteView.tsx
 *   "qassim"      → components/routes/RiyadhQassimRouteView.tsx
 *   "jubail"      → components/routes/JubailRiyadhRouteView.tsx
 *   "dmm-abqaiq"  → components/routes/DmmAbqaiqRouteView.tsx
 *   "neom"        → components/routes/RiyadhNeomRouteView.tsx
 *   "abha"        → components/routes/RiyadhAbhaRouteView.tsx
 *   "taif"        → components/routes/JeddahTaifRouteView.tsx
 *   "yanbu"       → components/routes/RiyadhYanbuRouteView.tsx
 *   "jubail-dammam" → components/routes/JubailDammamRouteView.tsx
 *   "tabuk-alula" → components/routes/TabukAlulaRouteView.tsx
 *   "dammam-batha" → components/routes/DammamBathaRouteView.tsx
 */
export interface LongRoutePage {
  path: string;
  reviewed: string;
  h1: string;
  /** Answer-first summary used as the WebPage/Service description. */
  summary: string;
  faqs: Faq[];
  serviceName: string;
  areaServed: string[];
  view: "default" | "riyadh-hail" | "khafji" | "qassim" | "jubail" | "dmm-abqaiq" | "neom" | "abha" | "taif" | "yanbu" | "jubail-dammam" | "tabuk-alula" | "dammam-batha" | "jeddah-makkah" | "makkah-jeddah" | "makkah-jed" | "makkah-madinah" | "madinah-makkah" | "makkah-taif" | "taif-makkah" | "tif-makkah" | "riyadh-makkah" | "ruh-makkah" | "makkah-riyadh" | "makkah-abha" | "makkah-alula" | "makkah-kaec" | "makkah-yanbu" | "port-makkah" | "makkah-port" | "makkah-dammam" | "ruh-jeddah" | "riyadh-madinah" | "jeddah-madinah" | "bah-dammam" | "riyadh-bahrain" | "khobar-bahrain" | "riyadh-tabuk" | "ruh-riyadh";
  /** Service.serviceType override (default "Intercity Transfer"). */
  serviceType?: string;
  /** Named places the page is about, emitted as WebPage.mentions (entities). */
  mentions?: Record<string, unknown>[];
  /** Primary page image (emitted as WebPage.primaryImageOfPage). */
  image?: { src: string; alt: string; credit?: { author: string; licence: string; licenceUrl?: string; source: string } };
  /** Places with coordinates: emitted as areaServed City nodes with GeoCoordinates. */
  places?: { name: string; lat: number; lon: number; region?: string }[];
  /** Destination geo meta tags (geo.region / geo.placename / geo.position / ICBM). */
  geo?: { region: string; placename: string; lat: number; lon: number };
  /** Open Graph image override for this page only. */
  ogImage?: string;
  /** Related route cards for views without shared-template content. */
  related?: { slug: string; text: string }[];
  /** Shared-template content (needed by "default" and "riyadh-hail"). */
  content?: LongRouteContent;
}

export const longRoutePages: Record<string, LongRoutePage> = {
  // Rebuilt in report 103: components/routes/RiyadhAirportCityView.tsx (data/riyadh-airport-to-riyadh-route.ts).
  "riyadh-airport-to-riyadh": {
    path: RAR_PATH,
    reviewed: RAR_REVIEWED,
    h1: RAR.h1,
    summary: RAR.summary,
    faqs: RAR_FAQS,
    serviceName: "Riyadh Airport to Riyadh Private Transfer",
    serviceType: "Airport Transfer",
    areaServed: ["Riyadh"],
    view: "ruh-riyadh",
    image: { src: RAR_PHOTOS.hall.src, alt: RAR_PHOTOS.hall.alt, credit: RAR_PHOTOS.hall.credit },
    places: [
      { name: "King Khalid International Airport", lat: 24.9576, lon: 46.6988, region: "Riyadh Province" },
      { name: "Riyadh", lat: 24.7136, lon: 46.6753, region: "Riyadh Province" },
    ],
    mentions: [
      { "@type": "Airport", name: "King Khalid International Airport", iataCode: "RUH", sameAs: "https://en.wikipedia.org/wiki/King_Khalid_International_Airport" },
      { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
      { "@type": "Place", name: "King Abdullah Financial District (KAFD)", sameAs: "https://en.wikipedia.org/wiki/King_Abdullah_Financial_District" },
      { "@type": "Place", name: "Kingdom Centre", sameAs: "https://en.wikipedia.org/wiki/Kingdom_Centre" },
      { "@type": "Place", name: "Roshn Front (formerly Riyadh Front)", sameAs: "https://en.wikipedia.org/wiki/Roshn_Front" },
      { "@type": "Place", name: "Boulevard City", sameAs: "https://en.wikipedia.org/wiki/Boulevard_City" },
      { "@type": "Place", name: "Al Malaz", sameAs: "https://en.wikipedia.org/wiki/Al_Malaz" },
      { "@type": "Place", name: "At-Turaif, Diriyah", sameAs: "https://en.wikipedia.org/wiki/At-Turaif_District" },
      { "@type": "Place", name: "Masmak Fortress", sameAs: "https://en.wikipedia.org/wiki/Masmak_fort" },
      { "@type": "Place", name: "Diplomatic Quarter, Riyadh" },
      { "@type": "Place", name: "Riyadh Metro Line 4 (Yellow Line)", sameAs: "https://en.wikipedia.org/wiki/Line_4_(Riyadh_Metro)" },
    ],
    ogImage: RAR_PHOTOS.hall.src,
  },
  // Rebuilt in report 101: components/routes/RiyadhTabukRouteView.tsx (data/riyadh-to-tabuk-route.ts).
  "riyadh-to-tabuk": {
    path: RT_PATH,
    reviewed: RT_REVIEWED,
    h1: RT.h1,
    summary: RT.summary,
    faqs: RT_FAQS,
    serviceName: "Riyadh to Tabuk Taxi and Private Car with Driver",
    areaServed: ["Riyadh", "Tabuk"],
    view: "riyadh-tabuk",
    image: { src: RT_PHOTOS.hero.src, alt: RT_PHOTOS.hero.alt, credit: RT_PHOTOS.hero.credit },
    places: [
      { name: "Riyadh", lat: 24.7136, lon: 46.6753, region: "Riyadh Province" },
      { name: "Tabuk", lat: 28.3835, lon: 36.5662, region: "Tabuk Province" },
    ],
    mentions: [
      { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
      { "@type": "Place", name: "Highway 65 (Saudi Arabia)", sameAs: "https://en.wikipedia.org/wiki/Highway_65_(Saudi_Arabia)" },
      { "@type": "AdministrativeArea", name: "Al-Qassim Province", sameAs: "https://en.wikipedia.org/wiki/Al-Qassim_Province" },
      { "@type": "City", name: "Buraidah", sameAs: "https://en.wikipedia.org/wiki/Buraidah" },
      { "@type": "AdministrativeArea", name: "Ha'il Province", sameAs: "https://en.wikipedia.org/wiki/Ha%27il_Province" },
      { "@type": "City", name: "Hail", sameAs: "https://en.wikipedia.org/wiki/Ha%27il" },
      { "@type": "City", name: "Dumat al-Jandal", sameAs: "https://en.wikipedia.org/wiki/Dumat_al-Jandal" },
      { "@type": "City", name: "Tayma", sameAs: "https://en.wikipedia.org/wiki/Tayma" },
      { "@type": "City", name: "Tabuk", sameAs: "https://en.wikipedia.org/wiki/Tabuk,_Saudi_Arabia" },
      { "@type": "AdministrativeArea", name: "Tabuk Province", sameAs: "https://en.wikipedia.org/wiki/Tabuk_Province" },
      { "@type": "Airport", name: "King Khalid International Airport", iataCode: "RUH", sameAs: "https://en.wikipedia.org/wiki/King_Khalid_International_Airport" },
      { "@type": "Airport", name: "Prince Sultan bin Abdulaziz Airport (Tabuk)", iataCode: "TUU", sameAs: "https://en.wikipedia.org/wiki/Prince_Sultan_bin_Abdulaziz_Airport" },
    ],
    ogImage: RT_PHOTOS.hero.src,
  },
  // Rebuilt in report 100: components/routes/KhobarBahrainRouteView.tsx (data/khobar-to-bahrain-route.ts).
  "khobar-to-bahrain": {
    path: KB_PATH,
    reviewed: KB_REVIEWED,
    h1: KB.h1,
    summary: KB.summary,
    faqs: KB_FAQS,
    serviceName: "Khobar to Bahrain Private Transfer",
    serviceType: "Cross-border Transfer",
    areaServed: ["Al Khobar", "Bahrain"],
    view: "khobar-bahrain",
    image: { src: KB_PHOTOS.hero.src, alt: KB_PHOTOS.hero.alt, credit: KB_PHOTOS.hero.credit },
    places: [
      { name: "Al Khobar", lat: 26.2794, lon: 50.2083, region: "Eastern Province" },
      { name: "Manama", lat: 26.234, lon: 50.5755, region: "Capital Governorate, Bahrain" },
    ],
    mentions: [
      { "@type": "City", name: "Al Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
      { "@type": "Place", name: "King Fahd Causeway", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_Causeway" },
      { "@type": "Place", name: "Umm an Nasan", sameAs: "https://en.wikipedia.org/wiki/Umm_an_Nasan" },
      { "@type": "City", name: "Manama", sameAs: "https://en.wikipedia.org/wiki/Manama" },
      { "@type": "Place", name: "Seef", sameAs: "https://en.wikipedia.org/wiki/Seef" },
      { "@type": "Place", name: "Juffair", sameAs: "https://en.wikipedia.org/wiki/Juffair" },
      { "@type": "Airport", name: "Bahrain International Airport", iataCode: "BAH", sameAs: "https://en.wikipedia.org/wiki/Bahrain_International_Airport" },
      { "@type": "Country", name: "Bahrain", sameAs: "https://en.wikipedia.org/wiki/Bahrain" },
    ],
    ogImage: KB_PHOTOS.hero.src,
  },
  // Rebuilt in report 97: components/routes/RiyadhBahrainRouteView.tsx (data/riyadh-to-bahrain-route.ts).
  "riyadh-to-bahrain": {
    path: RB_PATH,
    reviewed: RB_REVIEWED,
    h1: RB.h1,
    summary: RB.summary,
    faqs: RB_FAQS,
    serviceName: "Riyadh to Bahrain Private Transfer",
    serviceType: "Cross-border Transfer",
    areaServed: ["Riyadh", "Bahrain"],
    view: "riyadh-bahrain",
    image: { src: RB_PHOTOS.hero.src, alt: RB_PHOTOS.hero.alt, credit: RB_PHOTOS.hero.credit },
    places: [
      { name: "Riyadh", lat: 24.7136, lon: 46.6753, region: "Riyadh Province" },
      { name: "Manama", lat: 26.234, lon: 50.5755, region: "Capital Governorate, Bahrain" },
    ],
    mentions: [
      { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
      { "@type": "Place", name: "Highway 40 (Saudi Arabia)", sameAs: "https://en.wikipedia.org/wiki/Highway_40_(Saudi_Arabia)" },
      { "@type": "Place", name: "Eastern Province", sameAs: "https://en.wikipedia.org/wiki/Eastern_Province,_Saudi_Arabia" },
      { "@type": "City", name: "Al Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
      { "@type": "Place", name: "King Fahd Causeway", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_Causeway" },
      { "@type": "City", name: "Manama", sameAs: "https://en.wikipedia.org/wiki/Manama" },
      { "@type": "Airport", name: "Bahrain International Airport", iataCode: "BAH", sameAs: "https://en.wikipedia.org/wiki/Bahrain_International_Airport" },
      { "@type": "Country", name: "Bahrain", sameAs: "https://en.wikipedia.org/wiki/Bahrain" },
      { "@type": "Country", name: "Saudi Arabia", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia" },
    ],
    ogImage: RB_PHOTOS.hero.src,
  },
  // Rebuilt in report 96: components/routes/BahrainAirportDammamView.tsx (data/bahrain-airport-to-dammam-route.ts).
  "bahrain-airport-to-dammam": {
    path: BAH_PATH,
    reviewed: BAH_REVIEWED,
    h1: BAH.h1,
    summary: BAH.summary,
    faqs: BAH_FAQS,
    serviceName: "Bahrain Airport to Dammam Private Transfer",
    serviceType: "Cross-border Airport Transfer",
    areaServed: ["Bahrain", "Dammam"],
    view: "bah-dammam",
    image: { src: BAH_PHOTOS.hero.src, alt: BAH_PHOTOS.hero.alt, credit: BAH_PHOTOS.hero.credit },
    places: [
      { name: "Bahrain International Airport", lat: 26.2697, lon: 50.6329, region: "Muharraq, Bahrain" },
      { name: "Dammam", lat: 26.4344, lon: 50.1033, region: "Eastern Province" },
    ],
    mentions: [
      { "@type": "Airport", name: "Bahrain International Airport", iataCode: "BAH", sameAs: "https://en.wikipedia.org/wiki/Bahrain_International_Airport" },
      { "@type": "Place", name: "Muharraq", sameAs: "https://en.wikipedia.org/wiki/Muharraq" },
      { "@type": "City", name: "Manama", sameAs: "https://en.wikipedia.org/wiki/Manama" },
      { "@type": "Place", name: "King Fahd Causeway", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_Causeway" },
      { "@type": "City", name: "Al Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
      { "@type": "City", name: "Dammam", sameAs: "https://en.wikipedia.org/wiki/Dammam" },
      { "@type": "Airport", name: "King Fahd International Airport", iataCode: "DMM", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_International_Airport" },
      { "@type": "Country", name: "Bahrain", sameAs: "https://en.wikipedia.org/wiki/Bahrain" },
      { "@type": "Country", name: "Saudi Arabia", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia" },
    ],
    ogImage: BAH_PHOTOS.hero.src,
  },
  // Rebuilt in report 92: components/routes/JeddahMadinahRouteView.tsx (data/jeddah-to-madinah-route.ts).
  "jeddah-to-madinah": {
    path: JMD_PATH,
    reviewed: JMD_REVIEWED,
    h1: JMD.h1,
    summary: JMD.summary,
    faqs: JMD_FAQS,
    serviceName: "Jeddah to Madinah Private Transfer",
    areaServed: ["Jeddah", "Madinah"],
    view: "jeddah-madinah",
    image: { src: MAKKAH_P.nabawiGate.src, alt: MAKKAH_P.nabawiGate.alt, credit: MAKKAH_P.nabawiGate.credit },
    places: [
      { name: "Jeddah", lat: 21.5527, lon: 39.1628, region: "Makkah Province" },
      { name: "Madinah", lat: 24.4672, lon: 39.6112, region: "Madinah Province" },
    ],
    mentions: [
      { "@type": "City", name: "Jeddah", sameAs: "https://en.wikipedia.org/wiki/Jeddah" },
      { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport" },
      { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" },
      { "@type": "Mosque", name: "Al-Masjid an-Nabawi", sameAs: "https://en.wikipedia.org/wiki/Al-Masjid_an-Nabawi" },
      { "@type": "Mosque", name: "Quba Mosque", sameAs: "https://en.wikipedia.org/wiki/Quba_Mosque" },
      { "@type": "Mountain", name: "Mount Uhud", sameAs: "https://en.wikipedia.org/wiki/Mount_Uhud" },
      { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" },
      { "@type": "Thing", name: "Haramain High Speed Railway", sameAs: "https://en.wikipedia.org/wiki/Haramain_High_Speed_Railway" },
    ],
    ogImage: MAKKAH_P.nabawiGate.src,
  },
  // Rebuilt in report 91: components/routes/RiyadhMadinahRouteView.tsx (data/riyadh-to-madinah-route.ts).
  "riyadh-to-madinah": {
    path: RM_PATH,
    reviewed: RM_REVIEWED,
    h1: RM.h1,
    summary: RM.summary,
    faqs: RM_FAQS,
    serviceName: "Riyadh to Madinah Private Transfer",
    areaServed: ["Riyadh", "Madinah"],
    view: "riyadh-madinah",
    image: { src: MED_PHOTOS.plaza.src, alt: MED_PHOTOS.plaza.alt, credit: MED_PHOTOS.plaza.credit },
    places: [{ name: "Riyadh", lat: 24.7136, lon: 46.6753, region: "Riyadh Province" }, { name: "Madinah", lat: 24.4672, lon: 39.6112, region: "Madinah Province" }],
    mentions: [
      { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
      { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" },
      { "@type": "Mosque", name: "Al-Masjid an-Nabawi", sameAs: "https://en.wikipedia.org/wiki/Al-Masjid_an-Nabawi" },
      { "@type": "Mosque", name: "Quba Mosque", sameAs: "https://en.wikipedia.org/wiki/Quba_Mosque" },
      { "@type": "Mountain", name: "Mount Uhud", sameAs: "https://en.wikipedia.org/wiki/Mount_Uhud" },
      { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" },
      { "@type": "Place", name: "Al-Qassim Province", sameAs: "https://en.wikipedia.org/wiki/Al-Qassim_Province" },
    ],
    ogImage: MED_PHOTOS.plaza.src,
  },
  // Rebuilt in report 85: components/routes/RuhJeddahRouteView.tsx (data/riyadh-airport-to-jeddah-route.ts).
  "riyadh-airport-to-jeddah": {
    path: RUH_JED_PATH,
    reviewed: RUH_JED_REVIEWED,
    h1: RUH_JED.h1,
    summary: RUH_JED.summary,
    faqs: RUH_JED_FAQS,
    serviceName: "Riyadh Airport to Jeddah Private Transfer",
    serviceType: "Airport Transfer",
    areaServed: ["Riyadh", "Jeddah"],
    view: "ruh-jeddah",
    image: { src: MAKKAH_P.tuwaiq.src, alt: MAKKAH_P.tuwaiq.alt, credit: MAKKAH_P.tuwaiq.credit },
    places: [{ name: "Riyadh", lat: 24.9576, lon: 46.6988, region: "Riyadh Province" }, { name: "Jeddah", lat: 21.5527, lon: 39.1628, region: "Makkah Province" }],
    mentions: [
      { "@type": "Airport", name: "King Khalid International Airport", iataCode: "RUH", sameAs: "https://en.wikipedia.org/wiki/King_Khalid_International_Airport" },
      { "@type": "City", name: "Jeddah", sameAs: "https://en.wikipedia.org/wiki/Jeddah" },
      { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
      { "@type": "Place", name: "Highway 40 (Saudi Arabia)", sameAs: "https://en.wikipedia.org/wiki/Highway_40_(Saudi_Arabia)" },
      { "@type": "Place", name: "Tuwaiq Escarpment", sameAs: "https://en.wikipedia.org/wiki/Tuwaiq_Escarpment" },
    ],
    ogImage: MAKKAH_P.tuwaiq.src,
  },
  // Rebuilt in report 85: components/makkah/MakkahLongRouteViews.tsx (data/makkah-pages/makkah-long-routes.ts).
  "makkah-to-dammam": {
    path: MAKKAH_TO_DAMMAM.path,
    reviewed: LR_REVIEWED,
    h1: MAKKAH_TO_DAMMAM.h1,
    summary: MAKKAH_TO_DAMMAM.summary,
    faqs: MAKKAH_TO_DAMMAM_FAQS,
    serviceName: "Makkah to Dammam Private Transfer",
    areaServed: ["Makkah", "Riyadh", "Dammam", "Khobar", "Dhahran"],
    view: "makkah-dammam",
    image: { src: MAKKAH_P.dammamStreet.src, alt: MAKKAH_P.dammamStreet.alt, credit: MAKKAH_P.dammamStreet.credit },
    places: [{ name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }, { name: "Riyadh", lat: 24.7114, lon: 46.6744, region: "Riyadh Province" }, { name: "Dammam", lat: 26.4207, lon: 50.0888, region: "Eastern Province" }],
    mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" }, { "@type": "City", name: "Dammam", sameAs: "https://en.wikipedia.org/wiki/Dammam" }],
    ogImage: MAKKAH_P.dammamStreet.src,
  },
  "riyadh-to-hail": {
    path: RIYADH_HAIL.path,
    reviewed: RIYADH_HAIL.reviewed,
    h1: RIYADH_HAIL.hero.h1,
    summary: RIYADH_HAIL.quickAnswer,
    content: RIYADH_HAIL,
    faqs: RIYADH_HAIL_FAQS,
    serviceName: "Riyadh to Hail Private Transfer",
    areaServed: ["Riyadh", "Buraidah", "Hail"],
    view: "riyadh-hail",
  },
  "dammam-to-al-khafji": {
    path: DAMMAM_KHAFJI_PATH,
    reviewed: DAMMAM_KHAFJI_REVIEWED,
    h1: DAMMAM_KHAFJI.hero.h1,
    summary: DAMMAM_KHAFJI.quick.answer,
    faqs: DAMMAM_KHAFJI_FAQS,
    serviceName: "Dammam to Al Khafji Private Transfer",
    areaServed: ["Dammam", "Al Khafji"],
    view: "khafji",
  },
  "riyadh-to-qassim": {
    path: RIYADH_QASSIM_PATH,
    reviewed: RIYADH_QASSIM_REVIEWED,
    h1: RIYADH_QASSIM.hero.h1,
    summary: RIYADH_QASSIM.glance.answer,
    faqs: RIYADH_QASSIM_FAQS,
    serviceName: "Riyadh to Qassim Private Transfer",
    areaServed: ["Riyadh", "Buraidah", "Unaizah"],
    view: "qassim",
    related: RIYADH_QASSIM.related.routes,
  },
  "jubail-to-riyadh": {
    path: JUBAIL_RIYADH_PATH,
    reviewed: JUBAIL_RIYADH_REVIEWED,
    h1: JUBAIL_RIYADH.hero.h1,
    summary: JUBAIL_RIYADH.glance.answer,
    faqs: JUBAIL_RIYADH_FAQS,
    serviceName: "Jubail to Riyadh Private Transfer",
    areaServed: ["Jubail", "Riyadh"],
    view: "jubail",
  },
  "dammam-airport-to-abqaiq": {
    path: DMM_ABQAIQ_PATH,
    reviewed: DMM_ABQAIQ_REVIEWED,
    h1: DMM_ABQAIQ.hero.h1,
    summary: DMM_ABQAIQ.board.answer,
    faqs: DMM_ABQAIQ_FAQS,
    serviceName: "Dammam Airport to Abqaiq Private Transfer",
    areaServed: ["Dammam", "Abqaiq"],
    view: "dmm-abqaiq",
    related: DMM_ABQAIQ.related.routes,
  },
  "riyadh-to-neom": {
    path: NEOM_PATH,
    reviewed: NEOM_REVIEWED,
    h1: NEOM.hero.h1,
    summary: NEOM.glance.answer,
    faqs: NEOM_FAQS,
    serviceName: "Riyadh to NEOM Private Transfer",
    areaServed: ["Riyadh", "Tabuk", "NEOM"],
    view: "neom",
    image: NEOM.hero.image,
  },
  "riyadh-to-abha": {
    path: ABHA_PATH,
    reviewed: ABHA_REVIEWED,
    h1: ABHA.hero.h1,
    summary: ABHA.glance.answer,
    faqs: ABHA_FAQS,
    serviceName: "Riyadh to Abha Private Transfer",
    areaServed: ["Riyadh", "Abha"],
    view: "abha",
    image: { src: ABHA_PHOTOS.hero.src, alt: ABHA_PHOTOS.hero.alt, credit: ABHA_PHOTOS.hero.credit },
    places: [
      { name: "Riyadh", lat: 24.7136, lon: 46.6753, region: "Riyadh Region" },
      { name: "Abha", lat: 18.2164, lon: 42.5053, region: "Asir Region" },
    ],
    geo: { region: "SA-14", placename: "Abha, Asir Region, Saudi Arabia", lat: 18.2164, lon: 42.5053 },
    ogImage: ABHA_PHOTOS.hero.src,
  },
  "jeddah-to-taif": {
    path: TAIF_PATH,
    reviewed: TAIF_REVIEWED,
    h1: TAIF.hero.h1,
    summary: TAIF.glance.answer,
    faqs: TAIF_FAQS,
    serviceName: "Jeddah to Taif Private Transfer",
    areaServed: ["Jeddah", "Taif"],
    view: "taif",
    image: { src: TAIF_PHOTOS.hero.src, alt: TAIF_PHOTOS.hero.alt, credit: TAIF_PHOTOS.hero.credit },
    places: [
      { name: "Jeddah", lat: 21.4858, lon: 39.1925, region: "Makkah Province" },
      { name: "Taif", lat: 21.2703, lon: 40.4158, region: "Makkah Province" },
    ],
    ogImage: TAIF_PHOTOS.hero.src,
  },
  "riyadh-to-yanbu": {
    path: YANBU_PATH,
    reviewed: YANBU_REVIEWED,
    h1: YANBU.hero.h1,
    summary: YANBU.glance.answer,
    faqs: YANBU_FAQS,
    serviceName: "Riyadh to Yanbu Private Transfer",
    areaServed: ["Riyadh", "Yanbu"],
    view: "yanbu",
    image: { src: YANBU_PHOTOS.space.src, alt: YANBU_PHOTOS.space.alt, credit: YANBU_PHOTOS.space.credit },
    places: [
      { name: "Riyadh", lat: 24.7136, lon: 46.6753, region: "Riyadh Region" },
      { name: "Yanbu", lat: 24.0895, lon: 38.0618, region: "Madinah Province" },
    ],
    ogImage: YANBU_PHOTOS.street.src,
  },
  "jubail-to-dammam": {
    path: JUBAIL_DAMMAM_PATH,
    reviewed: JUBAIL_DAMMAM_REVIEWED,
    h1: JUBAIL_DAMMAM.hero.h1,
    summary: JUBAIL_DAMMAM.glance.answer,
    faqs: JUBAIL_DAMMAM_FAQS,
    serviceName: "Jubail to Dammam Private Transfer",
    areaServed: ["Jubail", "Dammam"],
    view: "jubail-dammam",
    image: { src: JUBAIL_DAMMAM_PHOTOS.corniche.src, alt: JUBAIL_DAMMAM_PHOTOS.corniche.alt, credit: JUBAIL_DAMMAM_PHOTOS.corniche.credit },
    places: [
      { name: "Jubail", lat: 27.005, lon: 49.658, region: "Eastern Province" },
      { name: "Dammam", lat: 26.4367, lon: 50.1039, region: "Eastern Province" },
    ],
    ogImage: JUBAIL_DAMMAM_PHOTOS.corniche.src,
  },
  "tabuk-to-alula": {
    path: TABUK_ALULA_PATH,
    reviewed: TABUK_ALULA_REVIEWED,
    h1: TABUK_ALULA.hero.h1,
    summary: TABUK_ALULA.glance.answer,
    faqs: TABUK_ALULA_FAQS,
    serviceName: "Tabuk to AlUla Private Transfer",
    areaServed: ["Tabuk", "AlUla"],
    view: "tabuk-alula",
    image: { src: TABUK_ALULA_PHOTOS.valley.src, alt: TABUK_ALULA_PHOTOS.valley.alt, credit: TABUK_ALULA_PHOTOS.valley.credit },
    places: [
      { name: "Tabuk", lat: 28.4013, lon: 36.567, region: "Tabuk Province" },
      { name: "AlUla", lat: 26.5589, lon: 37.9597, region: "Madinah Province" },
    ],
    ogImage: TABUK_ALULA_PHOTOS.valley.src,
  },
  "dammam-to-al-batha-border": {
    path: BATHA_PATH,
    reviewed: BATHA_REVIEWED,
    h1: BATHA.hero.h1,
    summary: BATHA.glance.answer,
    faqs: BATHA_FAQS,
    serviceName: "Dammam to Al Batha Border Private Transfer (Saudi side)",
    serviceType: "Border Transfer",
    areaServed: ["Dammam", "Eastern Province"],
    view: "dammam-batha",
    image: { src: BATHA_PHOTOS.dammam.src, alt: BATHA_PHOTOS.dammam.alt, credit: BATHA_PHOTOS.dammam.credit },
    places: [
      { name: "Dammam", lat: BATHA_POINTS.dammam.lat, lon: BATHA_POINTS.dammam.lon, region: "Eastern Province" },
    ],
    mentions: [
      {
        "@type": "Place",
        name: "Al Batha border crossing",
        alternateName: "منفذ البطحاء",
        description: "The Saudi-side land border facility between Saudi Arabia and the United Arab Emirates, on Route 95.",
        geo: { "@type": "GeoCoordinates", latitude: BATHA_POINTS.batha.lat, longitude: BATHA_POINTS.batha.lon },
        containedInPlace: { "@type": "AdministrativeArea", name: "Eastern Province", containedInPlace: { "@type": "Country", name: "Saudi Arabia" } },
      },
      {
        "@type": "Place",
        name: "Al Ghuwaifat",
        description: "The UAE-side border post opposite Al Batha, in the Al Dhafra Region of Abu Dhabi.",
        sameAs: "https://en.wikipedia.org/wiki/Ghuwaifat",
        containedInPlace: { "@type": "AdministrativeArea", name: "Al Dhafra Region, Abu Dhabi", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      },
      { "@type": "City", name: "Dammam", sameAs: "https://en.wikipedia.org/wiki/Dammam" },
    ],
    ogImage: BATHA_PHOTOS.dammam.src,
  },
  "jeddah-to-makkah": {
    path: JEDDAH_TO_MAKKAH.path,
    reviewed: JM_REVIEWED,
    h1: JEDDAH_TO_MAKKAH.h1,
    summary: JEDDAH_TO_MAKKAH.summary,
    faqs: JEDDAH_TO_MAKKAH_FAQS,
    serviceName: "Jeddah to Makkah Private Transfer",
    areaServed: ["Jeddah", "Makkah"],
    view: "jeddah-makkah",
    image: { src: MAKKAH_P.gate.src, alt: MAKKAH_P.gate.alt, credit: MAKKAH_P.gate.credit },
    places: [{ name: "Jeddah", lat: 21.486, lon: 39.1877, region: "Makkah Province" }, { name: "Makkah", lat: 21.4246, lon: 39.8249, region: "Makkah Province" }],
    mentions: [{ "@type": "City", name: "Jeddah", sameAs: "https://en.wikipedia.org/wiki/Jeddah" }, { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" }],
    ogImage: MAKKAH_P.gate.src,
  },
  "makkah-to-jeddah": {
    path: MAKKAH_TO_JEDDAH.path,
    reviewed: MJ_REVIEWED,
    h1: MAKKAH_TO_JEDDAH.h1,
    summary: MAKKAH_TO_JEDDAH.summary,
    faqs: MAKKAH_TO_JEDDAH_FAQS,
    serviceName: "Makkah to Jeddah Private Transfer",
    areaServed: ["Jeddah", "Makkah"],
    view: "makkah-jeddah",
    image: { src: MAKKAH_P.jeddahWaterfront.src, alt: MAKKAH_P.jeddahWaterfront.alt, credit: MAKKAH_P.jeddahWaterfront.credit },
    places: [{ name: "Jeddah", lat: 21.486, lon: 39.1877, region: "Makkah Province" }, { name: "Makkah", lat: 21.4246, lon: 39.8249, region: "Makkah Province" }],
    mentions: [
      { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" },
      { "@type": "City", name: "Jeddah", sameAs: "https://en.wikipedia.org/wiki/Jeddah" },
      { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" },
      { "@type": "Place", name: "Al-Balad (Historic Jeddah)", sameAs: "https://en.wikipedia.org/wiki/Al-Balad,_Jeddah" },
      { "@type": "Place", name: "Jeddah Corniche", sameAs: "https://en.wikipedia.org/wiki/Jeddah_Corniche" },
      { "@type": "Place", name: "King Fahd's Fountain", sameAs: "https://en.wikipedia.org/wiki/King_Fahd%27s_Fountain" },
      { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport" },
    ],
    ogImage: MAKKAH_P.jeddahWaterfront.src,
  },
  "makkah-to-jeddah-airport": {
    path: MAKKAH_TO_JED.path,
    reviewed: JM_REVIEWED,
    h1: MAKKAH_TO_JED.h1,
    summary: MAKKAH_TO_JED.summary,
    faqs: MAKKAH_TO_JED_FAQS,
    serviceName: "Makkah to Jeddah Airport Private Transfer",
    areaServed: ["Jeddah", "Makkah"],
    view: "makkah-jed",
    image: { src: MAKKAH_P.night.src, alt: MAKKAH_P.night.alt, credit: MAKKAH_P.night.credit },
    places: [{ name: "Jeddah", lat: 21.486, lon: 39.1877, region: "Makkah Province" }, { name: "Makkah", lat: 21.4246, lon: 39.8249, region: "Makkah Province" }],
    mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", icaoCode: "OEJN", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport" }],
    ogImage: MAKKAH_P.night.src,
  },
  "makkah-to-madinah": {
    path: MAKKAH_TO_MADINAH.path,
    reviewed: MM_REVIEWED,
    h1: MAKKAH_TO_MADINAH.h1,
    summary: MAKKAH_TO_MADINAH.summary,
    faqs: MAKKAH_TO_MADINAH_FAQS,
    serviceName: "Makkah to Madinah Private Transfer",
    areaServed: ["Makkah", "Madinah"],
    view: "makkah-madinah",
    image: { src: MAKKAH_P.nabawi.src, alt: MAKKAH_P.nabawi.alt, credit: MAKKAH_P.nabawi.credit },
    places: [{ name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }, { name: "Madinah", lat: 24.4672, lon: 39.6112, region: "Madinah Province" }],
    mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" }, { "@type": "Mosque", name: "Al-Masjid an-Nabawi", sameAs: "https://en.wikipedia.org/wiki/Al-Masjid_an-Nabawi" }, { "@type": "Thing", name: "Haramain High-Speed Railway", sameAs: "https://en.wikipedia.org/wiki/Haramain_high-speed_railway" }],
    ogImage: MAKKAH_P.nabawi.src,
  },
  "madinah-to-makkah": {
    path: MADINAH_TO_MAKKAH.path,
    reviewed: MM_REVIEWED,
    h1: MADINAH_TO_MAKKAH.h1,
    summary: MADINAH_TO_MAKKAH.summary,
    faqs: MADINAH_TO_MAKKAH_FAQS,
    serviceName: "Madinah to Makkah Private Transfer",
    areaServed: ["Madinah", "Makkah"],
    view: "madinah-makkah",
    image: { src: MAKKAH_P.dhulHulaifah.src, alt: MAKKAH_P.dhulHulaifah.alt, credit: MAKKAH_P.dhulHulaifah.credit },
    places: [{ name: "Madinah", lat: 24.4672, lon: 39.6112, region: "Madinah Province" }, { name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }],
    mentions: [{ "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" }, { "@type": "Place", name: "Dhul Hulaifah (Abyar Ali)" }, { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" }],
    ogImage: MAKKAH_P.dhulHulaifah.src,
  },
  "makkah-to-taif": {
    path: MAKKAH_TO_TAIF.path,
    reviewed: TR_REVIEWED,
    h1: MAKKAH_TO_TAIF.h1,
    summary: MAKKAH_TO_TAIF.summary,
    faqs: MAKKAH_TO_TAIF_FAQS,
    serviceName: "Makkah to Taif Private Transfer",
    areaServed: ["Makkah","Taif"],
    view: "makkah-taif",
    image: { src: MAKKAH_P.hadaHero.src, alt: MAKKAH_P.hadaHero.alt, credit: MAKKAH_P.hadaHero.credit },
    places: [{ name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }, { name: "Taif", lat: 21.2859, lon: 40.4151, region: "Makkah Province" }],
    mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "City", name: "Taif", sameAs: "https://en.wikipedia.org/wiki/Taif" }, { "@type": "Place", name: "Al-Hada" }],
    ogImage: MAKKAH_P.hadaHero.src,
  },
  "taif-to-makkah": {
    path: TAIF_TO_MAKKAH.path,
    reviewed: TR_REVIEWED,
    h1: TAIF_TO_MAKKAH.h1,
    summary: TAIF_TO_MAKKAH.summary,
    faqs: TAIF_TO_MAKKAH_FAQS,
    serviceName: "Taif to Makkah Private Transfer",
    areaServed: ["Taif","Makkah"],
    view: "taif-makkah",
    image: { src: MAKKAH_P.wadiMuharram.src, alt: MAKKAH_P.wadiMuharram.alt, credit: MAKKAH_P.wadiMuharram.credit },
    places: [{ name: "Taif", lat: 21.2859, lon: 40.4151, region: "Makkah Province" }, { name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }],
    mentions: [{ "@type": "City", name: "Taif", sameAs: "https://en.wikipedia.org/wiki/Taif" }, { "@type": "Place", name: "Wadi Muharram" }, { "@type": "Place", name: "Qarn al-Manazil (As-Sail al-Kabir)" }, { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" }],
    ogImage: MAKKAH_P.wadiMuharram.src,
  },
  "taif-airport-to-makkah": {
    path: TIF_TO_MAKKAH.path,
    reviewed: TR_REVIEWED,
    h1: TIF_TO_MAKKAH.h1,
    summary: TIF_TO_MAKKAH.summary,
    faqs: TIF_TO_MAKKAH_FAQS,
    serviceName: "Taif Airport to Makkah Private Transfer",
    areaServed: ["Taif","Makkah"],
    view: "tif-makkah",
    serviceType: "Airport transfer",
    image: { src: MAKKAH_P.qarnManazil.src, alt: MAKKAH_P.qarnManazil.alt, credit: MAKKAH_P.qarnManazil.credit },
    places: [{ name: "Taif", lat: 21.2859, lon: 40.4151, region: "Makkah Province" }, { name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }],
    mentions: [{ "@type": "Airport", name: "Taif International Airport", iataCode: "TIF", sameAs: "https://en.wikipedia.org/wiki/Taif_International_Airport" }, { "@type": "Place", name: "Qarn al-Manazil (As-Sail al-Kabir)" }, { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" }],
    ogImage: MAKKAH_P.qarnManazil.src,
  },
  // Rebuilt in report 104 (Riyadh–Makkah cluster): components/routes/riyadh-makkah/*, data/riyadh-makkah/*.
  "riyadh-to-makkah": {
    path: RMK_PATH,
    reviewed: RMC_REVIEWED,
    h1: RMK.h1,
    summary: RMK.summary,
    faqs: RMK_FAQS,
    serviceName: "Riyadh to Makkah Private Transfer",
    serviceType: "Intercity Transfer",
    areaServed: ["Riyadh", "Makkah"],
    view: "riyadh-makkah",
    image: { src: RMC_PHOTOS.tuwaiq.src, alt: RMC_PHOTOS.tuwaiq.alt, credit: RMC_PHOTOS.tuwaiq.credit },
    places: [{ name: "Riyadh", lat: 24.7114, lon: 46.6744, region: "Riyadh Province" }, { name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }],
    mentions: [
      { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
      { "@type": "Place", name: "Najd", sameAs: "https://en.wikipedia.org/wiki/Najd" },
      { "@type": "Place", name: "Tuwaiq Escarpment", sameAs: "https://en.wikipedia.org/wiki/Tuwaiq_Escarpment" },
      { "@type": "Place", name: "Route 40 (Makkah Road)", sameAs: "https://en.wikipedia.org/wiki/Highway_40_(Saudi_Arabia)" },
      { "@type": "Place", name: "Al-Quway'iyah" },
      { "@type": "Place", name: "Al-Muwayh", sameAs: "https://en.wikipedia.org/wiki/Al_Muwayh" },
      { "@type": "Place", name: "Qarn al-Manazil miqat, As-Sayl al-Kabir", sameAs: "https://en.wikipedia.org/wiki/As_Sayl_al_Kabir" },
      { "@type": "City", name: "Taif", sameAs: "https://en.wikipedia.org/wiki/Taif" },
      { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" },
      { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" },
      { "@type": "Thing", name: "Umrah", sameAs: "https://en.wikipedia.org/wiki/Umrah" },
    ],
    ogImage: RMC_PHOTOS.tuwaiq.src,
  },
  "riyadh-airport-to-makkah": {
    path: RAM_PATH,
    reviewed: RMC_REVIEWED,
    h1: RAM.h1,
    summary: RAM.summary,
    faqs: RAM_FAQS,
    serviceName: "Riyadh Airport to Makkah Private Transfer",
    serviceType: "Airport Transfer",
    areaServed: ["Riyadh", "Makkah"],
    view: "ruh-makkah",
    image: { src: RMC_PHOTOS.ruh.src, alt: RMC_PHOTOS.ruh.alt, credit: RMC_PHOTOS.ruh.credit },
    places: [{ name: "King Khalid International Airport", lat: 24.9576, lon: 46.6988, region: "Riyadh Province" }, { name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }],
    mentions: [
      { "@type": "Airport", name: "King Khalid International Airport", iataCode: "RUH", sameAs: "https://en.wikipedia.org/wiki/King_Khalid_International_Airport" },
      { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
      { "@type": "Place", name: "Route 40 (Makkah Road)", sameAs: "https://en.wikipedia.org/wiki/Highway_40_(Saudi_Arabia)" },
      { "@type": "Place", name: "Qarn al-Manazil miqat, As-Sayl al-Kabir", sameAs: "https://en.wikipedia.org/wiki/As_Sayl_al_Kabir" },
      { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport" },
      { "@type": "Airport", name: "Taif International Airport", iataCode: "TIF", sameAs: "https://en.wikipedia.org/wiki/Taif_International_Airport" },
      { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" },
      { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" },
      { "@type": "Thing", name: "Umrah", sameAs: "https://en.wikipedia.org/wiki/Umrah" },
      { "@type": "Thing", name: "Ihram", sameAs: "https://en.wikipedia.org/wiki/Ihram" },
    ],
    ogImage: RMC_PHOTOS.ruh.src,
  },
  "makkah-to-riyadh": {
    path: MKR_PATH,
    reviewed: RMC_REVIEWED,
    h1: MKR.h1,
    summary: MKR.summary,
    faqs: MKR_FAQS,
    serviceName: "Makkah to Riyadh Private Transfer",
    serviceType: "Intercity Transfer",
    areaServed: ["Makkah", "Riyadh"],
    view: "makkah-riyadh",
    image: { src: RMC_PHOTOS.makkahAerial.src, alt: RMC_PHOTOS.makkahAerial.alt, credit: RMC_PHOTOS.makkahAerial.credit },
    places: [{ name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }, { name: "Riyadh", lat: 24.7114, lon: 46.6744, region: "Riyadh Province" }],
    mentions: [
      { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" },
      { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" },
      { "@type": "Thing", name: "Zamzam water" },
      { "@type": "Place", name: "Route 40 (Makkah Road)", sameAs: "https://en.wikipedia.org/wiki/Highway_40_(Saudi_Arabia)" },
      { "@type": "Place", name: "Al-Muwayh", sameAs: "https://en.wikipedia.org/wiki/Al_Muwayh" },
      { "@type": "Place", name: "Al-Quway'iyah" },
      { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
      { "@type": "Thing", name: "Umrah", sameAs: "https://en.wikipedia.org/wiki/Umrah" },
    ],
    ogImage: RMC_PHOTOS.makkahAerial.src,
  },
  "makkah-to-abha": {
    path: MAKKAH_TO_ABHA.path,
    reviewed: LR_REVIEWED,
    h1: MAKKAH_TO_ABHA.h1,
    summary: MAKKAH_TO_ABHA.summary,
    faqs: MAKKAH_TO_ABHA_FAQS,
    serviceName: "Makkah to Abha Private Transfer",
    areaServed: ["Makkah","Abha"],
    view: "makkah-abha",
    image: { src: MAKKAH_P.soudah.src, alt: MAKKAH_P.soudah.alt, credit: MAKKAH_P.soudah.credit },
    places: [{ name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }, { name: "Abha", lat: 18.2164, lon: 42.5053, region: "Asir Province" }],
    mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "City", name: "Taif", sameAs: "https://en.wikipedia.org/wiki/Taif" }, { "@type": "City", name: "Al-Baha", sameAs: "https://en.wikipedia.org/wiki/Al_Bahah" }, { "@type": "City", name: "Abha", sameAs: "https://en.wikipedia.org/wiki/Abha" }],
    ogImage: MAKKAH_P.soudah.src,
  },
  "makkah-to-alula": {
    path: MAKKAH_TO_ALULA.path,
    reviewed: LR_REVIEWED,
    h1: MAKKAH_TO_ALULA.h1,
    summary: MAKKAH_TO_ALULA.summary,
    faqs: MAKKAH_TO_ALULA_FAQS,
    serviceName: "Makkah to AlUla Private Transfer",
    areaServed: ["Makkah","AlUla"],
    view: "makkah-alula",
    image: { src: MAKKAH_P.alulaValley.src, alt: MAKKAH_P.alulaValley.alt, credit: MAKKAH_P.alulaValley.credit },
    places: [{ name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }, { name: "AlUla", lat: 26.6086, lon: 37.9232, region: "Madinah Province" }],
    mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" }, { "@type": "City", name: "AlUla", sameAs: "https://en.wikipedia.org/wiki/AlUla" }],
    ogImage: MAKKAH_P.alulaValley.src,
  },
  "makkah-to-kaec": {
    path: MAKKAH_TO_KAEC.path,
    reviewed: LR_REVIEWED,
    h1: MAKKAH_TO_KAEC.h1,
    summary: MAKKAH_TO_KAEC.summary,
    faqs: MAKKAH_TO_KAEC_FAQS,
    serviceName: "Makkah to King Abdullah Economic City Private Transfer",
    areaServed: ["Makkah","King Abdullah Economic City"],
    view: "makkah-kaec",
    image: { src: MAKKAH_P.kaec.src, alt: MAKKAH_P.kaec.alt, credit: MAKKAH_P.kaec.credit },
    places: [{ name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }, { name: "King Abdullah Economic City", lat: 22.4417, lon: 39.1286, region: "Makkah Province" }],
    mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "City", name: "Jeddah", sameAs: "https://en.wikipedia.org/wiki/Jeddah" }, { "@type": "City", name: "King Abdullah Economic City", sameAs: "https://en.wikipedia.org/wiki/King_Abdullah_Economic_City" }],
    ogImage: MAKKAH_P.kaec.src,
  },
  "makkah-to-yanbu": {
    path: MAKKAH_TO_YANBU.path,
    reviewed: LR_REVIEWED,
    h1: MAKKAH_TO_YANBU.h1,
    summary: MAKKAH_TO_YANBU.summary,
    faqs: MAKKAH_TO_YANBU_FAQS,
    serviceName: "Makkah to Yanbu Private Transfer",
    areaServed: ["Makkah","Yanbu"],
    view: "makkah-yanbu",
    image: { src: MAKKAH_P.yanbuStreet.src, alt: MAKKAH_P.yanbuStreet.alt, credit: MAKKAH_P.yanbuStreet.credit },
    places: [{ name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }, { name: "Yanbu", lat: 24.0895, lon: 38.0618, region: "Madinah Province" }],
    mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "City", name: "Yanbu", sameAs: "https://en.wikipedia.org/wiki/Yanbu" }],
    ogImage: MAKKAH_P.yanbuStreet.src,
  },
  "jeddah-port-to-makkah": {
    path: PORT_TO_MAKKAH.path,
    reviewed: LR_REVIEWED,
    h1: PORT_TO_MAKKAH.h1,
    summary: PORT_TO_MAKKAH.summary,
    faqs: PORT_TO_MAKKAH_FAQS,
    serviceName: "Jeddah Islamic Port to Makkah Private Transfer",
    areaServed: ["Jeddah","Makkah"],
    view: "port-makkah",
    image: { src: MAKKAH_P.jeddahPort.src, alt: MAKKAH_P.jeddahPort.alt, credit: MAKKAH_P.jeddahPort.credit },
    places: [{ name: "Jeddah", lat: 21.4692, lon: 39.168, region: "Makkah Province" }, { name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }],
    mentions: [{ "@type": "Place", name: "Jeddah Islamic Port", sameAs: "https://en.wikipedia.org/wiki/Jeddah_Islamic_Port" }, { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" }],
    ogImage: MAKKAH_P.jeddahPort.src,
  },
  "makkah-to-jeddah-port": {
    path: MAKKAH_TO_PORT.path,
    reviewed: LR_REVIEWED,
    h1: MAKKAH_TO_PORT.h1,
    summary: MAKKAH_TO_PORT.summary,
    faqs: MAKKAH_TO_PORT_FAQS,
    serviceName: "Makkah to Jeddah Islamic Port Private Transfer",
    areaServed: ["Makkah","Jeddah"],
    view: "makkah-port",
    image: { src: MAKKAH_P.night.src, alt: MAKKAH_P.night.alt, credit: MAKKAH_P.night.credit },
    places: [{ name: "Makkah", lat: 21.4225, lon: 39.8262, region: "Makkah Province" }, { name: "Jeddah", lat: 21.4692, lon: 39.168, region: "Makkah Province" }],
    mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "Place", name: "Jeddah Islamic Port", sameAs: "https://en.wikipedia.org/wiki/Jeddah_Islamic_Port" }],
    ogImage: MAKKAH_P.night.src,
  },
};
