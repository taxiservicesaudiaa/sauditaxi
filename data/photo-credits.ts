import { CITY_PHOTOS } from "./abha-city-page";
import { JAZAN_PHOTOS } from "./jazan-city-page";
import { JEDDAH_PHOTOS } from "./jeddah-city-page";
import { TAIF_PHOTOS } from "./jeddah-to-taif-route";
import { PHOTOS as RIYADH_ABHA_PHOTOS } from "./riyadh-to-abha-route";
import { YANBU_PHOTOS } from "./riyadh-to-yanbu-route";
import { JUBAIL_DAMMAM_PHOTOS } from "./jubail-to-dammam-route";
import { KHAMIS_PHOTOS } from "./khamis-mushait-city-page";
import { RIYADH_PHOTOS } from "./riyadh-city-page";
import { HOFUF_PHOTOS } from "./hofuf-city-page";
import { KHOBAR_PHOTOS } from "./khobar-city-page";
import { TUU_PHOTOS } from "./tabuk-airport-page";
import { TABUK_ALULA_PHOTOS } from "./tabuk-to-alula-route";
import { BATHA_PHOTOS } from "./dammam-to-al-batha-route";
import { JPORT_PHOTOS } from "./jeddah-port-to-airport";
import { JAP_PHOTOS } from "./jeddah-airport-to-port";
import { RSM_PHOTOS } from "./jeddah-airport-to-red-sea-mall";
import { RYH_PHOTOS } from "./riyadh-city-hub";
import { MED_PHOTOS } from "./madinah-city-hub";
import { MKK_PHOTOS } from "./makkah-city-hub";
import { MAKKAH_EXTRA_PHOTOS } from "./makkah-photos";
import { JUBAIL_PHOTOS } from "@/data/jubail-city-page";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";
import { TIF_PHOTOS } from "@/data/taif-airport-page";
import { MED_AIRPORT_PHOTOS } from "@/data/madinah-airport-page";
import { KFC_PHOTOS } from "@/data/bahrain-causeway-page";
import { UAE_PHOTO } from "@/data/uae-border-page";
import { QATAR_PHOTOS } from "@/data/qatar-border-page";
import { JORDAN_PHOTOS } from "@/data/jordan-border-page";
import { MJ_PHOTOS } from "@/data/makkah-pages/jeddah-makkah-routes";
import { BAH_PHOTOS } from "@/data/bahrain-airport-to-dammam-route";
import { RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";
import { B2R_PHOTOS } from "@/data/bahrain-to-riyadh-route";
import { DUBAI_PHOTOS } from "@/data/riyadh-to-dubai-route";
import { X2R_PHOTOS } from "@/data/dubai-to-riyadh-route";
import { KUWAIT_PHOTOS } from "@/data/riyadh-to-kuwait-route";
import { KB_PHOTOS } from "@/data/khobar-to-bahrain-route";
import { D2B_PHOTOS } from "@/data/dammam-to-bahrain-route";
import { DMB_PHOTOS } from "@/data/dammam-airport-to-bahrain-route";
import { R2Q_PHOTOS } from "@/data/riyadh-to-doha-route";
import { Q2R_PHOTOS } from "@/data/doha-to-riyadh-route";
import { RKH_PHOTOS } from "@/data/riyadh-to-khobar-route";
import { KHR_PHOTOS } from "@/data/khobar-to-riyadh-route";
import { RTF_PHOTOS } from "@/data/riyadh-to-taif-route";
import { TFR_PHOTOS } from "@/data/taif-to-riyadh-route";
import { D2X_PHOTOS } from "@/data/dammam-to-dubai-route";
import { X2D_PHOTOS } from "@/data/dubai-to-dammam-route";
import { RAD_PHOTOS } from "@/data/riyadh-to-abu-dhabi-route";
import { ADR_PHOTOS } from "@/data/abu-dhabi-to-riyadh-route";
import { DKA_PHOTOS } from "@/data/dammam-to-kuwait-airport-route";
import { DKC_PHOTOS } from "@/data/dammam-to-kuwait-city-route";
import { JDX_PHOTOS } from "@/data/jeddah-to-dubai-route";
import { XDJ_PHOTOS } from "@/data/dubai-to-jeddah-route";
import { RJD_PHOTOS } from "@/data/riyadh-to-jeddah-route";
import { MDJ_PHOTOS } from "@/data/madinah-to-jeddah-route";
import { MJA_PHOTOS } from "@/data/madinah-to-jeddah-airport-route";
import { JMD_PHOTOS } from "@/data/jeddah-to-madinah-route";
import { JAM_PHOTOS } from "@/data/jeddah-airport-to-madinah-route";
import { KCD_PHOTOS } from "@/data/kuwait-city-to-dammam-route";
import { KAD_PHOTOS } from "@/data/kuwait-airport-to-dammam-route";
import { MKM_PHOTOS } from "@/data/makkah-to-madinah-route";
import { MDM_PHOTOS } from "@/data/madinah-to-makkah-route";
import { JTM_PHOTOS } from "@/data/jeddah-to-makkah-route";
import { MTJ_PHOTOS } from "@/data/makkah-to-jeddah-route";
import { MJX_PHOTOS } from "@/data/makkah-to-jeddah-airport-route";
import { JAU_PHOTOS } from "@/data/jeddah-airport-to-makkah-umrah-route";
import { UTS_PHOTOS } from "@/data/umrah-taxi-service-page";
import { RHF_PHOTOS } from "@/data/riyadh-to-hofuf-route";
import { DK_PHOTOS } from "@/data/dammam-khobar-shared";
import { TJD_PHOTOS } from "@/data/taif-to-jeddah-route";
import { TFM_PHOTOS } from "@/data/taif-to-makkah-route";
import { MKT_PHOTOS } from "@/data/makkah-to-taif-route";
import { TAM_PHOTOS } from "@/data/taif-airport-to-makkah-route";
import { UTB_PHOTOS } from "@/data/alula-airport-to-tabuk-route";
import { DMR_PHOTOS } from "@/data/dammam-airport-to-riyadh-route";
import { RDM_PHOTOS } from "@/data/riyadh-airport-to-dammam-route";
import { BKH_PHOTOS } from "@/data/bahrain-to-khobar-route";
import { M2D_PHOTOS } from "@/data/manama-to-dammam-route";
import { Q2K_PHOTOS } from "@/data/doha-to-al-khobar-route";
import { K2Q_PHOTOS } from "@/data/al-khobar-to-doha-route";
import { DMC_PHOTOS } from "@/data/dammam-city-page";
import { AT_PHOTOS } from "@/data/airport-transfers-hub";
import { ZS_PHOTOS } from "@/data/ziyarat-service-page";
import { IC_FLEET_PHOTOS, IC_PHOTOS } from "@/data/intercity-hub";
import { DH_PHOTOS } from "@/data/dammam-hofuf-shared";
import { QRY_PHOTOS } from "@/data/qassim-to-riyadh-route";
import { RJB_PHOTOS } from "@/data/riyadh-to-jubail-route";
import { DKB_PHOTOS } from "@/data/dammam-airport-to-khobar-route";
import { KDB_PHOTOS } from "@/data/khobar-to-dammam-airport-route";
import { RAL_PHOTOS } from "@/data/riyadh-to-alula-route";
import { ALR_PHOTOS } from "@/data/alula-to-riyadh-route";
import { DJB_PHOTOS } from "@/data/dammam-to-jubail-route";
import { DQB_PHOTOS } from "@/data/dammam-to-qatar-border-route";
import { DMJ_PHOTOS } from "@/data/dammam-airport-to-jubail-route";
import { HFR_PHOTOS } from "@/data/hofuf-to-riyadh-route";
import { AL_PHOTOS } from "@/data/madinah-alula-shared";
import { JRD_PHOTOS } from "@/data/jeddah-to-riyadh-route";
import { RT_PHOTOS } from "@/data/riyadh-to-tabuk-route";
import { RAR_PHOTOS } from "@/data/riyadh-airport-to-riyadh-route";
import { R2A_PHOTOS } from "@/data/riyadh-to-riyadh-airport-route";
import { RMC_NEW_PHOTOS, RMC_PHOTOS } from "@/data/riyadh-makkah/shared";
import { VEHICLE_PHOTOS } from "@/data/route-vehicle-fares";
import { FLEET_PHOTOS } from "@/data/fleet";
import { IMAGE_CREDITS } from "./image-credits";

/**
 * Attribution for every licensed (Creative Commons / public-domain) photo used
 * on the site, shown once on /image-credits instead of under each photo
 * (owner decision, 25 Nov 2026). The credit data stays with each page's photo
 * set, so adding a credited photo there lists it here automatically.
 */

export type PhotoCreditItem = {
  src: string;
  caption: string;
  title: string;
  author: string;
  licence: string;
  licenceUrl?: string;
  source: string;
};

export type PhotoCreditGroup = { page: string; href: string; items: PhotoCreditItem[] };

type CreditedPhoto = {
  src: string;
  caption: string;
  credit?: { title: string; author: string; licence: string; licenceUrl?: string; source: string };
};

function items(photos: Record<string, CreditedPhoto>): PhotoCreditItem[] {
  const seen = new Set<string>();
  const out: PhotoCreditItem[] = [];
  for (const p of Object.values(photos)) {
    if (!p.credit || seen.has(p.src)) continue;
    seen.add(p.src);
    out.push({ src: p.src, caption: p.caption, ...p.credit });
  }
  return out;
}

function hubItem(src: string): PhotoCreditItem[] {
  const c = IMAGE_CREDITS[src];
  return c ? [{ src, ...c }] : [];
}

export const PHOTO_CREDIT_GROUPS: PhotoCreditGroup[] = [
  { page: "Private Transfers in Riyadh", href: "/taxi-service/riyadh", items: items(RIYADH_PHOTOS) },
  { page: "Private Transfers in Hofuf", href: "/taxi-service/hofuf", items: items(HOFUF_PHOTOS) },
  { page: "Private Transfers in Khobar", href: "/taxi-service/khobar", items: items(KHOBAR_PHOTOS) },
  { page: "Tabuk Airport Transfers (TUU)", href: "/airport-transfer/tabuk-airport", items: items(TUU_PHOTOS) },
  { page: "Private Transfers in Jeddah", href: "/taxi-service/jeddah", items: items(JEDDAH_PHOTOS) },
  { page: "Jeddah to Taif", href: "/routes/jeddah-to-taif", items: items(TAIF_PHOTOS) },
  { page: "Riyadh to Yanbu", href: "/routes/riyadh-to-yanbu", items: items(YANBU_PHOTOS) },
  { page: "Tabuk to AlUla", href: "/routes/tabuk-to-alula", items: items(TABUK_ALULA_PHOTOS) },
  { page: "Dammam to Al Batha Border", href: "/routes/dammam-to-al-batha-border", items: items(BATHA_PHOTOS) },
  { page: "Jeddah Islamic Port to Jeddah Airport", href: "/jeddah/jeddah-islamic-port-to-jeddah-airport", items: items(JPORT_PHOTOS) },
  { page: "Jeddah Airport to Jeddah Islamic Port", href: "/jeddah/jeddah-airport-to-jeddah-islamic-port", items: items(JAP_PHOTOS) },
  { page: "Jeddah Airport to Red Sea Mall", href: "/jeddah/jeddah-airport-to-red-sea-mall", items: items(RSM_PHOTOS) },
  { page: "Riyadh City Guide", href: "/cities/riyadh", items: items(RYH_PHOTOS) },
  { page: "Private Transfers in Madinah", href: "/cities/madinah", items: items(MED_PHOTOS) },
  { page: "Private Transfers in Makkah", href: "/cities/makkah", items: items(MKK_PHOTOS) },
  { page: "Makkah transfer pages", href: "/taxi-service/makkah", items: items(MAKKAH_EXTRA_PHOTOS) },
  { page: "Private Transfers in Jubail", href: "/taxi-service/jubail", items: items(JUBAIL_PHOTOS) },
  { page: "Jeddah Airport Transfers", href: "/airport-transfer/jeddah-airport", items: items(JED_PHOTOS) },
  { page: "Taif Airport Transfers", href: "/airport-transfer/taif-airport", items: items(TIF_PHOTOS) },
  { page: "Madinah Airport Transfers", href: "/airport-transfer/madinah-airport", items: items(MED_AIRPORT_PHOTOS) },
  { page: "King Fahd Causeway Transfers", href: "/border-transfers/bahrain-causeway", items: items(KFC_PHOTOS) },
  { page: "Saudi Arabia to UAE Border Transfer", href: "/border-transfers/uae-border", items: items({ hero: UAE_PHOTO }) },
  { page: "Saudi Arabia to Qatar Border Transfer", href: "/border-transfers/qatar-border", items: items(QATAR_PHOTOS) },
  { page: "Saudi Arabia to Jordan Border Transfers", href: "/border-transfers/jordan-border", items: items(JORDAN_PHOTOS) },
  { page: "Makkah to Jeddah Private Transfer", href: "/routes/makkah-to-jeddah", items: items(MJ_PHOTOS) },
  { page: "Bahrain Airport to Dammam Private Transfer", href: "/routes/bahrain-airport-to-dammam", items: items(BAH_PHOTOS) },
  { page: "Riyadh to Bahrain Private Transfer", href: "/routes/riyadh-to-bahrain", items: items(RB_PHOTOS) },
  { page: "Bahrain to Riyadh Private Transfer", href: "/routes/bahrain-to-riyadh", items: items({ hero: B2R_PHOTOS.hero, bay: B2R_PHOTOS.bay, roads: B2R_PHOTOS.roads }) },
  { page: "Riyadh to Dubai Private Transfer", href: "/routes/riyadh-to-dubai", items: items({ downtownAerial: DUBAI_PHOTOS.downtownAerial, marina: DUBAI_PHOTOS.marina, businessBay: DUBAI_PHOTOS.businessBay, dxb: DUBAI_PHOTOS.dxb, jumeirah: DUBAI_PHOTOS.jumeirah }) },
  { page: "Dubai to Riyadh Private Transfer", href: "/routes/dubai-to-riyadh", items: items({ sunrise: DUBAI_PHOTOS.sunrise, creek: DUBAI_PHOTOS.creek, road: DUBAI_PHOTOS.road, mosque: DUBAI_PHOTOS.mosque, night: X2R_PHOTOS.night }) },
  { page: "Riyadh to Kuwait Private Transfer", href: "/routes/riyadh-to-kuwait-city", items: items({ towers: KUWAIT_PHOTOS.towers, skyline: KUWAIT_PHOTOS.skyline, dasman: KUWAIT_PHOTOS.dasman, gulfRoad: KUWAIT_PHOTOS.gulfRoad, marina: KUWAIT_PHOTOS.marina, salmiya: KUWAIT_PHOTOS.salmiya, seif: KUWAIT_PHOTOS.seif, hamra: KUWAIT_PHOTOS.hamra, towersNight: KUWAIT_PHOTOS.towersNight }) },
  { page: "Kuwait to Riyadh Private Transfer", href: "/routes/kuwait-city-to-riyadh", items: items({ liberation: KUWAIT_PHOTOS.liberation, mubarakiya: KUWAIT_PHOTOS.mubarakiya, mosque: KUWAIT_PHOTOS.mosque }) },
  { page: "Khobar to Bahrain Private Transfer", href: "/routes/khobar-to-bahrain", items: items(KB_PHOTOS) },
  { page: "Dammam to Bahrain Private Transfer", href: "/routes/dammam-to-bahrain", items: items(D2B_PHOTOS) },
  { page: "Dammam Airport to Bahrain Private Transfer", href: "/routes/dammam-airport-to-bahrain", items: items(DMB_PHOTOS) },
  { page: "Riyadh to Doha Private Transfer", href: "/routes/riyadh-to-doha", items: items(R2Q_PHOTOS) },
  { page: "Doha to Riyadh Private Transfer", href: "/routes/doha-to-riyadh", items: items(Q2R_PHOTOS) },
  { page: "Riyadh to Khobar Private Transfer", href: "/routes/riyadh-to-khobar", items: items(RKH_PHOTOS) },
  { page: "Khobar to Riyadh Private Transfer", href: "/routes/khobar-to-riyadh", items: items(KHR_PHOTOS) },
  { page: "Riyadh to Taif Private Transfer", href: "/routes/riyadh-to-taif", items: items(RTF_PHOTOS) },
  { page: "Taif to Riyadh Private Transfer", href: "/routes/taif-to-riyadh", items: items(TFR_PHOTOS) },
  { page: "Dammam to Dubai Private Transfer", href: "/routes/dammam-to-dubai", items: items(D2X_PHOTOS) },
  { page: "Dubai to Dammam Private Transfer", href: "/routes/dubai-to-dammam", items: items(X2D_PHOTOS) },
  { page: "Riyadh to Abu Dhabi Private Transfer", href: "/routes/riyadh-to-abu-dhabi", items: items(RAD_PHOTOS) },
  { page: "Abu Dhabi to Riyadh Private Transfer", href: "/routes/abu-dhabi-to-riyadh", items: items(ADR_PHOTOS) },
  { page: "Dammam to Kuwait Airport Transfer", href: "/routes/dammam-to-kuwait-airport", items: items(DKA_PHOTOS) },
  { page: "Dammam to Kuwait City Private Transfer", href: "/routes/dammam-to-kuwait-city", items: items(DKC_PHOTOS) },
  { page: "Jeddah to Dubai Private Transfer", href: "/routes/jeddah-to-dubai", items: items(JDX_PHOTOS) },
  { page: "Dubai to Jeddah Private Transfer", href: "/routes/dubai-to-jeddah", items: items(XDJ_PHOTOS) },
  { page: "Riyadh to Jeddah Private Transfer", href: "/routes/riyadh-to-jeddah", items: items(RJD_PHOTOS) },
  { page: "Madinah to Jeddah Private Transfer", href: "/routes/madinah-to-jeddah", items: items(MDJ_PHOTOS) },
  { page: "Madinah to Jeddah Airport Transfer", href: "/routes/madinah-to-jeddah-airport", items: items(MJA_PHOTOS) },
  { page: "Jeddah to Madinah Private Transfer", href: "/routes/jeddah-to-madinah", items: items(JMD_PHOTOS) },
  { page: "Jeddah Airport to Madinah Transfer", href: "/routes/jeddah-airport-to-madinah", items: items(JAM_PHOTOS) },
  { page: "Kuwait City to Dammam Private Transfer", href: "/routes/kuwait-city-to-dammam", items: items(KCD_PHOTOS) },
  { page: "Kuwait Airport to Dammam Transfer", href: "/routes/kuwait-airport-to-dammam", items: items(KAD_PHOTOS) },
  { page: "Makkah to Madinah Private Transfer", href: "/routes/makkah-to-madinah", items: items(MKM_PHOTOS) },
  { page: "Madinah to Makkah Private Transfer", href: "/routes/madinah-to-makkah", items: items(MDM_PHOTOS) },
  { page: "Jeddah to Makkah Private Transfer", href: "/routes/jeddah-to-makkah", items: items(JTM_PHOTOS) },
  { page: "Makkah to Jeddah Private Transfer", href: "/routes/makkah-to-jeddah", items: items(MTJ_PHOTOS) },
  { page: "Makkah to Jeddah Airport Transfer", href: "/routes/makkah-to-jeddah-airport", items: items(MJX_PHOTOS) },
  { page: "Jeddah Airport to Makkah Umrah Transfer", href: "/makkah/jeddah-airport-to-makkah-umrah", items: items(JAU_PHOTOS) },
  { page: "Umrah Taxi Service", href: "/umrah-taxi-service", items: items(UTS_PHOTOS) },
  { page: "Riyadh to Hofuf Private Transfer", href: "/routes/riyadh-to-hofuf", items: items(RHF_PHOTOS) },
  { page: "Dammam to Al Khobar and Al Khobar to Dammam", href: "/routes/dammam-to-khobar", items: items(DK_PHOTOS) },
  { page: "Taif to Jeddah Private Transfer", href: "/routes/taif-to-jeddah", items: items(TJD_PHOTOS) },
  { page: "Taif to Makkah Private Transfer", href: "/routes/taif-to-makkah", items: items(TFM_PHOTOS) },
  { page: "Makkah to Taif Private Transfer", href: "/routes/makkah-to-taif", items: items(MKT_PHOTOS) },
  { page: "Taif Airport to Makkah Private Transfer", href: "/routes/taif-airport-to-makkah", items: items(TAM_PHOTOS) },
  { page: "AlUla Airport to Tabuk Private Transfer", href: "/routes/alula-airport-to-tabuk", items: items(UTB_PHOTOS) },
  { page: "Dammam Airport to Riyadh Private Transfer", href: "/routes/dammam-airport-to-riyadh", items: items(DMR_PHOTOS) },
  { page: "Riyadh Airport to Dammam Private Transfer", href: "/routes/riyadh-airport-to-dammam", items: items(RDM_PHOTOS) },
  { page: "Bahrain to Khobar Private Transfer", href: "/routes/bahrain-to-khobar", items: items(BKH_PHOTOS) },
  { page: "Manama to Dammam Private Transfer", href: "/routes/manama-to-dammam", items: items(M2D_PHOTOS) },
  { page: "Doha to Al Khobar Private Transfer", href: "/routes/doha-to-al-khobar", items: items(Q2K_PHOTOS) },
  { page: "Al Khobar to Doha Private Transfer", href: "/routes/al-khobar-to-doha", items: items(K2Q_PHOTOS) },
  { page: "Taxi in Dammam", href: "/taxi-service/dammam", items: items(DMC_PHOTOS) },
  { page: "Airport Transfers in Saudi Arabia", href: "/airport-transfers", items: items(AT_PHOTOS) },
  { page: "Ziyarat Taxi in Makkah and Madinah", href: "/ziyarat-taxi-service", items: items({ ...ZS_PHOTOS, camry: VEHICLE_PHOTOS.camry, yukon: VEHICLE_PHOTOS.yukon }) },
  { page: "Intercity Transfers", href: "/intercity-transfers", items: items({ ...IC_PHOTOS, ...IC_FLEET_PHOTOS }) },
  { page: "Dammam to Hofuf and Hofuf to Dammam", href: "/routes/dammam-to-hofuf", items: items(DH_PHOTOS) },
  { page: "Qassim to Riyadh Private Transfer", href: "/routes/qassim-to-riyadh", items: items(QRY_PHOTOS) },
  { page: "Riyadh to Jubail Private Transfer", href: "/routes/riyadh-to-jubail", items: items(RJB_PHOTOS) },
  { page: "Dammam Airport to Khobar Private Transfer", href: "/routes/dammam-airport-to-khobar", items: items(DKB_PHOTOS) },
  { page: "Khobar to Dammam Airport Private Transfer", href: "/routes/khobar-to-dammam-airport", items: items(KDB_PHOTOS) },
  { page: "Riyadh to AlUla Private Transfer", href: "/routes/riyadh-to-alula", items: items(RAL_PHOTOS) },
  { page: "AlUla to Riyadh Private Transfer", href: "/routes/alula-to-riyadh", items: items(ALR_PHOTOS) },
  { page: "Dammam to Jubail Private Transfer", href: "/routes/dammam-to-jubail", items: items(DJB_PHOTOS) },
  { page: "Dammam to Qatar Border Private Transfer", href: "/routes/dammam-to-qatar-border", items: items(DQB_PHOTOS) },
  { page: "Dammam Airport to Jubail Private Transfer", href: "/routes/dammam-airport-to-jubail", items: items(DMJ_PHOTOS) },
  { page: "Hofuf to Riyadh Private Transfer", href: "/routes/hofuf-to-riyadh", items: items(HFR_PHOTOS) },
  { page: "Madinah to AlUla, AlUla to Madinah and AlUla Airport to Madinah", href: "/routes/madinah-to-alula", items: items(AL_PHOTOS) },
  { page: "Jeddah to Riyadh Private Transfer", href: "/routes/jeddah-to-riyadh", items: items(JRD_PHOTOS) },
  { page: "Riyadh to Tabuk Private Transfer", href: "/routes/riyadh-to-tabuk", items: items(RT_PHOTOS) },
  { page: "Riyadh Airport to Riyadh Private Transfer", href: "/routes/riyadh-airport-to-riyadh", items: items(RAR_PHOTOS) },
  { page: "Riyadh to Riyadh Airport Private Transfer", href: "/routes/riyadh-to-riyadh-airport", items: items({ departures: R2A_PHOTOS.departures, gate: R2A_PHOTOS.gate }) },
  { page: "Riyadh to Makkah Private Transfer", href: "/routes/riyadh-to-makkah", items: items({ muwayh: RMC_NEW_PHOTOS.muwayh }) },
  { page: "Riyadh Airport to Makkah Private Transfer", href: "/routes/riyadh-airport-to-makkah", items: items({ ruh: RMC_PHOTOS.ruh, pilgrims: RMC_NEW_PHOTOS.pilgrims }) },
  { page: "Makkah to Riyadh Private Transfer", href: "/routes/makkah-to-riyadh", items: items({ makkahAerial: RMC_NEW_PHOTOS.makkahAerial }) },
  { page: "Jubail to Dammam", href: "/routes/jubail-to-dammam", items: items(JUBAIL_DAMMAM_PHOTOS) },
  { page: "Riyadh to Abha", href: "/routes/riyadh-to-abha", items: items(RIYADH_ABHA_PHOTOS) },
  { page: "Private Transfers in Abha", href: "/taxi-service/abha", items: items(CITY_PHOTOS) },
  { page: "Abha Airport Transfers", href: "/airport-transfer/abha-airport", items: hubItem("/images/asir/abha-city-view.webp") },
  { page: "Private Transfers in Khamis Mushait", href: "/taxi-service/khamis-mushait", items: items(KHAMIS_PHOTOS) },
  { page: "Private Transfers in Jazan", href: "/taxi-service/jazan", items: items(JAZAN_PHOTOS) },
  { page: "Jazan Airport Transfers", href: "/airport-transfer/jazan-airport", items: hubItem("/images/jazan/jazan-mangroves.webp") },
  { page: "Vehicle photos (route fares)", href: "/routes/jeddah-to-makkah#fares", items: items(VEHICLE_PHOTOS) },
  { page: "Our Fleet", href: "/fleet", items: items(FLEET_PHOTOS) },
].filter((g) => g.items.length > 0);
