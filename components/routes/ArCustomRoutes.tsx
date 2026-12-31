import type { Crumb } from "@/components/Breadcrumbs";
import { SchemaScript } from "@/components/seo/SchemaScript";
import type { Faq } from "@/data/faqs";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { DammamBahrainRouteView } from "@/components/routes/DammamBahrainRouteView";
import { DmmBahrainRouteView } from "@/components/routes/DmmBahrainRouteView";
import { RiyadhDohaRouteView } from "@/components/routes/RiyadhDohaRouteView";
import { DohaRiyadhRouteView } from "@/components/routes/DohaRiyadhRouteView";
import { RiyadhKhobarRouteView } from "@/components/routes/RiyadhKhobarRouteView";
import { KhobarRiyadhRouteView } from "@/components/routes/KhobarRiyadhRouteView";
import { RiyadhTaifRouteView } from "@/components/routes/RiyadhTaifRouteView";
import { TaifRiyadhRouteView } from "@/components/routes/TaifRiyadhRouteView";
import { DammamDubaiRouteView } from "@/components/routes/DammamDubaiRouteView";
import { DubaiDammamRouteView } from "@/components/routes/DubaiDammamRouteView";
import { RiyadhAbuDhabiRouteView } from "@/components/routes/RiyadhAbuDhabiRouteView";
import { AbuDhabiRiyadhRouteView } from "@/components/routes/AbuDhabiRiyadhRouteView";
import { DammamKwiRouteView } from "@/components/routes/DammamKwiRouteView";
import { DammamKuwaitCityRouteView } from "@/components/routes/DammamKuwaitCityRouteView";
import { JeddahDubaiRouteView } from "@/components/routes/JeddahDubaiRouteView";
import { DubaiJeddahRouteView } from "@/components/routes/DubaiJeddahRouteView";
import { RiyadhJeddahRouteView } from "@/components/routes/RiyadhJeddahRouteView";
import { JeddahRiyadhRouteView } from "@/components/routes/JeddahRiyadhRouteView";
import { MadinahJeddahRouteView } from "@/components/routes/MadinahJeddahRouteView";
import { MadinahJedRouteView } from "@/components/routes/MadinahJedRouteView";
import { JeddahMadinahRouteView } from "@/components/routes/JeddahMadinahRouteView";
import { JedMadinahRouteView } from "@/components/routes/JedMadinahRouteView";
import { KuwaitCityDammamRouteView } from "@/components/routes/KuwaitCityDammamRouteView";
import { KwiDammamRouteView } from "@/components/routes/KwiDammamRouteView";
import { MakkahToMadinahRouteView } from "@/components/routes/MakkahToMadinahRouteView";
import { MadinahToMakkahRouteView } from "@/components/routes/MadinahToMakkahRouteView";
import { JeddahToMakkahRouteView } from "@/components/routes/JeddahToMakkahRouteView";
import { MakkahToJeddahRouteView } from "@/components/routes/MakkahToJeddahRouteView";
import { MakkahToJedRouteView } from "@/components/routes/MakkahToJedRouteView";
import { JedMakkahUmrahRouteView } from "@/components/routes/JedMakkahUmrahRouteView";
import { UmrahServiceRouteView } from "@/components/routes/UmrahServiceRouteView";
import { RiyadhHofufRouteView } from "@/components/routes/RiyadhHofufRouteView";
import { DammamKhobarRouteView } from "@/components/routes/DammamKhobarRouteView";
import { TaifJeddahRouteView } from "@/components/routes/TaifJeddahRouteView";
import { DammamHofufRouteView } from "@/components/routes/DammamHofufRouteView";
import { HofufDammamRouteView } from "@/components/routes/HofufDammamRouteView";
import { QassimRiyadhRouteView } from "@/components/routes/QassimRiyadhRouteView";
import { RiyadhJubailRouteView } from "@/components/routes/RiyadhJubailRouteView";
import { DmmKhobarRouteView } from "@/components/routes/DmmKhobarRouteView";
import { KhobarDmmRouteView } from "@/components/routes/KhobarDmmRouteView";
import { RiyadhAlulaRouteView } from "@/components/routes/RiyadhAlulaRouteView";
import { AlulaRiyadhRouteView } from "@/components/routes/AlulaRiyadhRouteView";
import { DammamJubailRouteView } from "@/components/routes/DammamJubailRouteView";
import { DammamQatarBorderRouteView } from "@/components/routes/DammamQatarBorderRouteView";
import { DmmJubailRouteView } from "@/components/routes/DmmJubailRouteView";
import { TaifMakkahRouteView } from "@/components/routes/TaifMakkahRouteView";
import { MakkahTaifRouteView } from "@/components/routes/MakkahTaifRouteView";
import { TifMakkahRouteView } from "@/components/routes/TifMakkahRouteView";
import { UlhTabukRouteView } from "@/components/routes/UlhTabukRouteView";
import { DmmRiyadhRouteView } from "@/components/routes/DmmRiyadhRouteView";
import { RuhDammamRouteView } from "@/components/routes/RuhDammamRouteView";
import { BahKhobarRouteView } from "@/components/routes/BahKhobarRouteView";
import { KhobarBahrainRouteView } from "@/components/routes/KhobarBahrainRouteView";
import { KhobarDammamRouteView } from "@/components/routes/KhobarDammamRouteView";
import { HofufRiyadhRouteView } from "@/components/routes/HofufRiyadhRouteView";
import { MadinahAlulaRouteView } from "@/components/routes/MadinahAlulaRouteView";
import { AlulaMadinahRouteView } from "@/components/routes/AlulaMadinahRouteView";
import { UlhMadinahRouteView } from "@/components/routes/UlhMadinahRouteView";
import { D2B_AR, D2B_FAQS_AR, D2B_PHOTOS, D2B_REVIEWED } from "@/data/dammam-to-bahrain-route";
import { DMB_AR, DMB_FAQS_AR, DMB_PHOTOS, DMB_REVIEWED } from "@/data/dammam-airport-to-bahrain-route";
import { R2Q_AR, R2Q_FAQS_AR, R2Q_PHOTOS, R2Q_REVIEWED } from "@/data/riyadh-to-doha-route";
import { Q2R_AR, Q2R_FAQS_AR, Q2R_PHOTOS, Q2R_REVIEWED } from "@/data/doha-to-riyadh-route";
import { RKH_AR, RKH_FAQS_AR, RKH_PHOTOS, RKH_REVIEWED } from "@/data/riyadh-to-khobar-route";
import { KHR_AR, KHR_FAQS_AR, KHR_PHOTOS, KHR_REVIEWED } from "@/data/khobar-to-riyadh-route";
import { RTF_AR, RTF_FAQS_AR, RTF_PHOTOS, RTF_REVIEWED } from "@/data/riyadh-to-taif-route";
import { TFR_AR, TFR_FAQS_AR, TFR_PHOTOS, TFR_REVIEWED } from "@/data/taif-to-riyadh-route";
import { D2X_AR, D2X_FAQS_AR, D2X_PHOTOS, D2X_REVIEWED } from "@/data/dammam-to-dubai-route";
import { X2D_AR, X2D_FAQS_AR, X2D_PHOTOS, X2D_REVIEWED } from "@/data/dubai-to-dammam-route";
import { RAD_AR, RAD_FAQS_AR, RAD_PHOTOS, RAD_REVIEWED } from "@/data/riyadh-to-abu-dhabi-route";
import { ADR_AR, ADR_FAQS_AR, ADR_PHOTOS, ADR_REVIEWED } from "@/data/abu-dhabi-to-riyadh-route";
import { DKA_AR, DKA_FAQS_AR, DKA_PHOTOS, DKA_REVIEWED } from "@/data/dammam-to-kuwait-airport-route";
import { DKC_AR, DKC_FAQS_AR, DKC_PHOTOS, DKC_REVIEWED } from "@/data/dammam-to-kuwait-city-route";
import { JDX_AR, JDX_FAQS_AR, JDX_PHOTOS, JDX_REVIEWED } from "@/data/jeddah-to-dubai-route";
import { XDJ_AR, XDJ_FAQS_AR, XDJ_PHOTOS, XDJ_REVIEWED } from "@/data/dubai-to-jeddah-route";
import { RJD_AR, RJD_FAQS_AR, RJD_PHOTOS, RJD_REVIEWED } from "@/data/riyadh-to-jeddah-route";
import { JRD_AR, JRD_FAQS_AR, JRD_PHOTOS, JRD_REVIEWED } from "@/data/jeddah-to-riyadh-route";
import { MDJ_AR, MDJ_FAQS_AR, MDJ_PHOTOS, MDJ_REVIEWED } from "@/data/madinah-to-jeddah-route";
import { MJA_AR, MJA_FAQS_AR, MJA_PHOTOS, MJA_REVIEWED } from "@/data/madinah-to-jeddah-airport-route";
import { JMD_AR, JMD_FAQS_AR, JMD_PHOTOS, JMD_REVIEWED } from "@/data/jeddah-to-madinah-route";
import { JAM_AR, JAM_FAQS_AR, JAM_PHOTOS, JAM_REVIEWED } from "@/data/jeddah-airport-to-madinah-route";
import { KCD_AR, KCD_FAQS_AR, KCD_PHOTOS, KCD_REVIEWED } from "@/data/kuwait-city-to-dammam-route";
import { KAD_AR, KAD_FAQS_AR, KAD_PHOTOS, KAD_REVIEWED } from "@/data/kuwait-airport-to-dammam-route";
import { MKM_AR, MKM_FAQS_AR, MKM_PHOTOS, MKM_REVIEWED } from "@/data/makkah-to-madinah-route";
import { MDM_AR, MDM_FAQS_AR, MDM_PHOTOS, MDM_REVIEWED } from "@/data/madinah-to-makkah-route";
import { JTM_AR, JTM_FAQS_AR, JTM_PHOTOS, JTM_REVIEWED } from "@/data/jeddah-to-makkah-route";
import { MTJ_AR, MTJ_FAQS_AR, MTJ_PHOTOS, MTJ_REVIEWED } from "@/data/makkah-to-jeddah-route";
import { MJX_AR, MJX_FAQS_AR, MJX_PHOTOS, MJX_REVIEWED } from "@/data/makkah-to-jeddah-airport-route";
import { JAU_AR, JAU_FAQS_AR, JAU_PHOTOS, JAU_REVIEWED } from "@/data/jeddah-airport-to-makkah-umrah-route";
import { UTS_AR, UTS_FAQS_AR, UTS_PHOTOS, UTS_REVIEWED } from "@/data/umrah-taxi-service-page";
import { RHF_AR, RHF_FAQS_AR, RHF_PHOTOS, RHF_REVIEWED } from "@/data/riyadh-to-hofuf-route";
import { DKH_AR, DKH_FAQS_AR, DKH_PHOTOS, DKH_REVIEWED } from "@/data/dammam-to-khobar-route";
import { TJD_AR, TJD_FAQS_AR, TJD_PHOTOS, TJD_REVIEWED } from "@/data/taif-to-jeddah-route";
import { DHF_AR, DHF_FAQS_AR, DHF_PHOTOS, DHF_REVIEWED } from "@/data/dammam-to-hofuf-route";
import { HFD_AR, HFD_FAQS_AR, HFD_PHOTOS, HFD_REVIEWED } from "@/data/hofuf-to-dammam-route";
import { QRY_AR, QRY_FAQS_AR, QRY_PHOTOS, QRY_REVIEWED } from "@/data/qassim-to-riyadh-route";
import { RJB_AR, RJB_FAQS_AR, RJB_PHOTOS, RJB_REVIEWED } from "@/data/riyadh-to-jubail-route";
import { DKB_AR, DKB_FAQS_AR, DKB_PHOTOS, DKB_REVIEWED } from "@/data/dammam-airport-to-khobar-route";
import { KDB_AR, KDB_FAQS_AR, KDB_PHOTOS, KDB_REVIEWED } from "@/data/khobar-to-dammam-airport-route";
import { RAL_AR, RAL_FAQS_AR, RAL_PHOTOS, RAL_REVIEWED } from "@/data/riyadh-to-alula-route";
import { ALR_AR, ALR_FAQS_AR, ALR_PHOTOS, ALR_REVIEWED } from "@/data/alula-to-riyadh-route";
import { DJB_AR, DJB_FAQS_AR, DJB_PHOTOS, DJB_REVIEWED } from "@/data/dammam-to-jubail-route";
import { DQB_AR, DQB_FAQS_AR, DQB_PHOTOS, DQB_REVIEWED } from "@/data/dammam-to-qatar-border-route";
import { DMJ_AR, DMJ_FAQS_AR, DMJ_PHOTOS, DMJ_REVIEWED } from "@/data/dammam-airport-to-jubail-route";
import { TFM_AR, TFM_FAQS_AR, TFM_PHOTOS, TFM_REVIEWED } from "@/data/taif-to-makkah-route";
import { MKT_AR, MKT_FAQS_AR, MKT_PHOTOS, MKT_REVIEWED } from "@/data/makkah-to-taif-route";
import { TAM_AR, TAM_FAQS_AR, TAM_PHOTOS, TAM_REVIEWED } from "@/data/taif-airport-to-makkah-route";
import { UTB_AR, UTB_FAQS_AR, UTB_PHOTOS, UTB_REVIEWED } from "@/data/alula-airport-to-tabuk-route";
import { DMR_AR, DMR_FAQS_AR, DMR_PHOTOS, DMR_REVIEWED } from "@/data/dammam-airport-to-riyadh-route";
import { RDM_AR, RDM_FAQS_AR, RDM_PHOTOS, RDM_REVIEWED } from "@/data/riyadh-airport-to-dammam-route";
import { BKH_AR, BKH_FAQS_AR, BKH_PHOTOS, BKH_REVIEWED } from "@/data/bahrain-to-khobar-route";
import { ManamaDammamRouteView } from "@/components/routes/ManamaDammamRouteView";
import { M2D_AR, M2D_FAQS_AR, M2D_PHOTOS, M2D_REVIEWED } from "@/data/manama-to-dammam-route";
import { DohaKhobarRouteView } from "@/components/routes/DohaKhobarRouteView";
import { Q2K_AR, Q2K_FAQS_AR, Q2K_PHOTOS, Q2K_REVIEWED } from "@/data/doha-to-al-khobar-route";
import { ArafatVisitView } from "@/components/makkah/ArafatVisitView";
import { ARF_AR, ARF_FAQS_AR, ARF_PHOTOS, ARF_REVIEWED } from "@/data/makkah-to-arafat-page";
import { KhobarDohaRouteView } from "@/components/routes/KhobarDohaRouteView";
import { K2Q_AR, K2Q_FAQS_AR, K2Q_PHOTOS, K2Q_REVIEWED } from "@/data/al-khobar-to-doha-route";
import { KB_AR, KB_FAQS_AR, KB_PHOTOS, KB_REVIEWED } from "@/data/khobar-to-bahrain-route";
import { KHD_AR, KHD_FAQS_AR, KHD_PHOTOS, KHD_REVIEWED } from "@/data/khobar-to-dammam-route";
import { HFR_AR, HFR_FAQS_AR, HFR_PHOTOS, HFR_REVIEWED } from "@/data/hofuf-to-riyadh-route";
import { MAL_AR, MAL_FAQS_AR, MAL_PHOTOS, MAL_REVIEWED } from "@/data/madinah-to-alula-route";
import { ALM_AR, ALM_FAQS_AR, ALM_PHOTOS, ALM_REVIEWED } from "@/data/alula-to-madinah-route";
import { ULM_AR, ULM_FAQS_AR, ULM_PHOTOS, ULM_REVIEWED } from "@/data/alula-airport-to-madinah-route";
import { IC_AR, IC_PHOTOS, IC_REVIEWED } from "@/data/intercity-hub";
import { IntercityHubView } from "@/components/services/IntercityHubView";
import { DammamCityView } from "@/components/city-transfer/DammamCityView";
import { AirportHubView } from "@/components/services/AirportHubView";
import { AT_AR, AT_FAQS_AR, AT_PHOTOS, AT_REVIEWED } from "@/data/airport-transfers-hub";
import { ZiyaratServiceHub } from "@/components/services/ZiyaratServiceHub";
import { ZS_AR, ZS_FAQS_AR, ZS_PHOTOS, ZS_REVIEWED } from "@/data/ziyarat-service-page";
import { DMC_AR, DMC_FAQS_AR, DMC_PHOTOS, DMC_REVIEWED } from "@/data/dammam-city-page";

/**
 * Arabic pages that use the same rebuilt layout as their English page (owner, 10 Dec 2026:
 * "update Arabic pages along the way"). Keyed by the English route slug; app/ar/[...slug]/page.tsx
 * renders these before the generic Arabic route shells. Copy lives next to the English copy in
 * each route's data file (…_AR exports), so both languages stay in step.
 */

type ArCustomRoute = {
  h1: string;
  summary: string;
  faqs: Faq[];
  reviewed: string;
  image: string;
  serviceType: string;
  areaServed: string;
  render: (p: { crumbs: Crumb[]; path: string; faqs: Faq[] }) => React.ReactNode;
};

export const AR_CUSTOM_ROUTES: Record<string, ArCustomRoute> = {
  "dammam-to-bahrain": {
    h1: D2B_AR.h1,
    summary: D2B_AR.summary,
    faqs: D2B_FAQS_AR,
    reviewed: D2B_REVIEWED,
    image: D2B_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "البحرين",
    render: (p) => <DammamBahrainRouteView locale="ar" {...p} />,
  },
  "dammam-airport-to-bahrain": {
    h1: DMB_AR.h1,
    summary: DMB_AR.summary,
    faqs: DMB_FAQS_AR,
    reviewed: DMB_REVIEWED,
    image: DMB_PHOTOS.hero.src,
    serviceType: "Cross-border Airport Transfer",
    areaServed: "البحرين",
    render: (p) => <DmmBahrainRouteView locale="ar" {...p} />,
  },
  "riyadh-to-doha": {
    h1: R2Q_AR.h1,
    summary: R2Q_AR.summary,
    faqs: R2Q_FAQS_AR,
    reviewed: R2Q_REVIEWED,
    image: R2Q_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "قطر",
    render: (p) => <RiyadhDohaRouteView locale="ar" {...p} />,
  },
  "doha-to-riyadh": {
    h1: Q2R_AR.h1,
    summary: Q2R_AR.summary,
    faqs: Q2R_FAQS_AR,
    reviewed: Q2R_REVIEWED,
    image: Q2R_PHOTOS.skyline.src,
    serviceType: "Cross-border Transfer",
    areaServed: "المملكة العربية السعودية",
    render: (p) => <DohaRiyadhRouteView locale="ar" {...p} />,
  },
  "riyadh-to-khobar": {
    h1: RKH_AR.h1,
    summary: RKH_AR.summary,
    faqs: RKH_FAQS_AR,
    reviewed: RKH_REVIEWED,
    image: RKH_PHOTOS.lawns.src,
    serviceType: "Intercity Transfer",
    areaServed: "الخبر",
    render: (p) => <RiyadhKhobarRouteView locale="ar" {...p} />,
  },
  "khobar-to-riyadh": {
    h1: KHR_AR.h1,
    summary: KHR_AR.summary,
    faqs: KHR_FAQS_AR,
    reviewed: KHR_REVIEWED,
    image: KHR_PHOTOS.kingdom.src,
    serviceType: "Intercity Transfer",
    areaServed: "الرياض",
    render: (p) => <KhobarRiyadhRouteView locale="ar" {...p} />,
  },
  "riyadh-to-taif": {
    h1: RTF_AR.h1,
    summary: RTF_AR.summary,
    faqs: RTF_FAQS_AR,
    reviewed: RTF_REVIEWED,
    image: RTF_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "الطائف",
    render: (p) => <RiyadhTaifRouteView locale="ar" {...p} />,
  },
  "taif-to-riyadh": {
    h1: TFR_AR.h1,
    summary: TFR_AR.summary,
    faqs: TFR_FAQS_AR,
    reviewed: TFR_REVIEWED,
    image: TFR_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "الرياض",
    render: (p) => <TaifRiyadhRouteView locale="ar" {...p} />,
  },
  "dammam-to-dubai": {
    h1: D2X_AR.h1,
    summary: D2X_AR.summary,
    faqs: D2X_FAQS_AR,
    reviewed: D2X_REVIEWED,
    image: D2X_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "دبي",
    render: (p) => <DammamDubaiRouteView locale="ar" {...p} />,
  },
  "dubai-to-dammam": {
    h1: X2D_AR.h1,
    summary: X2D_AR.summary,
    faqs: X2D_FAQS_AR,
    reviewed: X2D_REVIEWED,
    image: X2D_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "الدمام",
    render: (p) => <DubaiDammamRouteView locale="ar" {...p} />,
  },
  "riyadh-to-abu-dhabi": {
    h1: RAD_AR.h1,
    summary: RAD_AR.summary,
    faqs: RAD_FAQS_AR,
    reviewed: RAD_REVIEWED,
    image: RAD_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "أبوظبي",
    render: (p) => <RiyadhAbuDhabiRouteView locale="ar" {...p} />,
  },
  "abu-dhabi-to-riyadh": {
    h1: ADR_AR.h1,
    summary: ADR_AR.summary,
    faqs: ADR_FAQS_AR,
    reviewed: ADR_REVIEWED,
    image: ADR_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "الرياض",
    render: (p) => <AbuDhabiRiyadhRouteView locale="ar" {...p} />,
  },
  "dammam-to-kuwait-airport": {
    h1: DKA_AR.h1,
    summary: DKA_AR.summary,
    faqs: DKA_FAQS_AR,
    reviewed: DKA_REVIEWED,
    image: DKA_PHOTOS.hero.src,
    serviceType: "Cross-border Airport Transfer",
    areaServed: "الكويت",
    render: (p) => <DammamKwiRouteView locale="ar" {...p} />,
  },
  "dammam-to-kuwait-city": {
    h1: DKC_AR.h1,
    summary: DKC_AR.summary,
    faqs: DKC_FAQS_AR,
    reviewed: DKC_REVIEWED,
    image: DKC_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "الكويت",
    render: (p) => <DammamKuwaitCityRouteView locale="ar" {...p} />,
  },
  "jeddah-to-dubai": {
    h1: JDX_AR.h1,
    summary: JDX_AR.summary,
    faqs: JDX_FAQS_AR,
    reviewed: JDX_REVIEWED,
    image: JDX_PHOTOS.jeddah.src,
    serviceType: "Cross-border Transfer",
    areaServed: "دبي",
    render: (p) => <JeddahDubaiRouteView locale="ar" {...p} />,
  },
  "dubai-to-jeddah": {
    h1: XDJ_AR.h1,
    summary: XDJ_AR.summary,
    faqs: XDJ_FAQS_AR,
    reviewed: XDJ_REVIEWED,
    image: XDJ_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "جدة",
    render: (p) => <DubaiJeddahRouteView locale="ar" {...p} />,
  },
  "riyadh-to-jeddah": {
    h1: RJD_AR.h1,
    summary: RJD_AR.summary,
    faqs: RJD_FAQS_AR,
    reviewed: RJD_REVIEWED,
    image: RJD_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "جدة",
    render: (p) => <RiyadhJeddahRouteView locale="ar" {...p} />,
  },
  "jeddah-to-riyadh": {
    h1: JRD_AR.h1,
    summary: JRD_AR.summary,
    faqs: JRD_FAQS_AR,
    reviewed: JRD_REVIEWED,
    image: JRD_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "الرياض",
    render: (p) => <JeddahRiyadhRouteView locale="ar" {...p} />,
  },
  "madinah-to-jeddah": {
    h1: MDJ_AR.h1,
    summary: MDJ_AR.summary,
    faqs: MDJ_FAQS_AR,
    reviewed: MDJ_REVIEWED,
    image: MDJ_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "جدة",
    render: (p) => <MadinahJeddahRouteView locale="ar" {...p} />,
  },
  "madinah-to-jeddah-airport": {
    h1: MJA_AR.h1,
    summary: MJA_AR.summary,
    faqs: MJA_FAQS_AR,
    reviewed: MJA_REVIEWED,
    image: MJA_PHOTOS.hero.src,
    serviceType: "Airport Transfer",
    areaServed: "جدة",
    render: (p) => <MadinahJedRouteView locale="ar" {...p} />,
  },
  "jeddah-to-madinah": {
    h1: JMD_AR.h1,
    summary: JMD_AR.summary,
    faqs: JMD_FAQS_AR,
    reviewed: JMD_REVIEWED,
    image: JMD_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "المدينة المنورة",
    render: (p) => <JeddahMadinahRouteView locale="ar" {...p} />,
  },
  "jeddah-airport-to-madinah": {
    h1: JAM_AR.h1,
    summary: JAM_AR.summary,
    faqs: JAM_FAQS_AR,
    reviewed: JAM_REVIEWED,
    image: JAM_PHOTOS.hero.src,
    serviceType: "Airport Transfer",
    areaServed: "المدينة المنورة",
    render: (p) => <JedMadinahRouteView locale="ar" {...p} />,
  },
  "kuwait-city-to-dammam": {
    h1: KCD_AR.h1,
    summary: KCD_AR.summary,
    faqs: KCD_FAQS_AR,
    reviewed: KCD_REVIEWED,
    image: KCD_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "الدمام",
    render: (p) => <KuwaitCityDammamRouteView locale="ar" {...p} />,
  },
  "kuwait-airport-to-dammam": {
    h1: KAD_AR.h1,
    summary: KAD_AR.summary,
    faqs: KAD_FAQS_AR,
    reviewed: KAD_REVIEWED,
    image: KAD_PHOTOS.hall.src,
    serviceType: "Cross-border Airport Transfer",
    areaServed: "الدمام",
    render: (p) => <KwiDammamRouteView locale="ar" {...p} />,
  },
  "makkah-to-madinah": {
    h1: MKM_AR.h1,
    summary: MKM_AR.summary,
    faqs: MKM_FAQS_AR,
    reviewed: MKM_REVIEWED,
    image: MKM_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "المدينة المنورة",
    render: (p) => <MakkahToMadinahRouteView locale="ar" {...p} />,
  },
  "madinah-to-makkah": {
    h1: MDM_AR.h1,
    summary: MDM_AR.summary,
    faqs: MDM_FAQS_AR,
    reviewed: MDM_REVIEWED,
    image: MDM_PHOTOS.hero.src,
    serviceType: "Umrah Transfer",
    areaServed: "مكة المكرمة",
    render: (p) => <MadinahToMakkahRouteView locale="ar" {...p} />,
  },
  "jeddah-to-makkah": {
    h1: JTM_AR.h1,
    summary: JTM_AR.summary,
    faqs: JTM_FAQS_AR,
    reviewed: JTM_REVIEWED,
    image: JTM_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "مكة المكرمة",
    render: (p) => <JeddahToMakkahRouteView locale="ar" {...p} />,
  },
  "makkah-to-jeddah": {
    h1: MTJ_AR.h1,
    summary: MTJ_AR.summary,
    faqs: MTJ_FAQS_AR,
    reviewed: MTJ_REVIEWED,
    image: MTJ_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "جدة",
    render: (p) => <MakkahToJeddahRouteView locale="ar" {...p} />,
  },
  "makkah-to-jeddah-airport": {
    h1: MJX_AR.h1,
    summary: MJX_AR.summary,
    faqs: MJX_FAQS_AR,
    reviewed: MJX_REVIEWED,
    image: MJX_PHOTOS.t1.src,
    serviceType: "Airport Transfer",
    areaServed: "جدة",
    render: (p) => <MakkahToJedRouteView locale="ar" {...p} />,
  },
  // A /makkah point page, keyed by its English path without the leading slash (see the pointTransferV2 branch in
  // app/ar/[...slug]/page.tsx).
  "makkah/makkah-to-arafat": {
    h1: ARF_AR.h1,
    summary: ARF_AR.summary,
    faqs: ARF_FAQS_AR,
    reviewed: ARF_REVIEWED,
    image: ARF_PHOTOS.arafat.src,
    serviceType: "Ziyarat",
    areaServed: "مكة المكرمة",
    render: (p) => <ArafatVisitView locale="ar" {...p} />,
  },
  "makkah/jeddah-airport-to-makkah-umrah": {
    h1: JAU_AR.h1,
    summary: JAU_AR.summary,
    faqs: JAU_FAQS_AR,
    reviewed: JAU_REVIEWED,
    image: JAU_PHOTOS.hero.src,
    serviceType: "Umrah Airport Transfer",
    areaServed: "مكة المكرمة",
    render: (p) => <JedMakkahUmrahRouteView locale="ar" {...p} />,
  },
  // A service page, keyed by its English path without the leading slash (see the serviceV2 branch in
  // app/ar/[...slug]/page.tsx).
  "intercity-transfers": {
    h1: IC_AR.h1,
    summary: IC_AR.intro,
    faqs: IC_AR.faqs,
    reviewed: IC_REVIEWED,
    image: IC_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "المملكة العربية السعودية",
    render: (p) => <IntercityHubView locale="ar" {...p} />,
  },
  "umrah-taxi-service": {
    h1: UTS_AR.h1,
    summary: UTS_AR.summary,
    faqs: UTS_FAQS_AR,
    reviewed: UTS_REVIEWED,
    image: UTS_PHOTOS.hero.src,
    serviceType: "Umrah Transfer",
    areaServed: "مكة المكرمة والمدينة المنورة",
    render: (p) => <UmrahServiceRouteView locale="ar" {...p} />,
  },
  "dammam-airport-to-jubail": {
    h1: DMJ_AR.h1,
    summary: DMJ_AR.summary,
    faqs: DMJ_FAQS_AR,
    reviewed: DMJ_REVIEWED,
    image: DMJ_PHOTOS.apron.src,
    serviceType: "Airport Transfer",
    areaServed: "مطار الملك فهد الدولي والجبيل",
    render: (p) => <DmmJubailRouteView locale="ar" {...p} />,
  },
  "dammam-to-qatar-border": {
    h1: DQB_AR.h1,
    summary: DQB_AR.summary,
    faqs: DQB_FAQS_AR,
    reviewed: DQB_REVIEWED,
    image: DQB_PHOTOS.road.src,
    serviceType: "Border Transfer",
    areaServed: "الدمام والخبر والظهران وسلوى",
    render: (p) => <DammamQatarBorderRouteView locale="ar" {...p} />,
  },
  "dammam-to-jubail": {
    h1: DJB_AR.h1,
    summary: DJB_AR.summary,
    faqs: DJB_FAQS_AR,
    reviewed: DJB_REVIEWED,
    image: DJB_PHOTOS.aerial.src,
    serviceType: "Intercity Transfer",
    areaServed: "الدمام والجبيل",
    render: (p) => <DammamJubailRouteView locale="ar" {...p} />,
  },
  "alula-to-riyadh": {
    h1: ALR_AR.h1,
    summary: ALR_AR.summary,
    faqs: ALR_FAQS_AR,
    reviewed: ALR_REVIEWED,
    image: ALR_PHOTOS.oldTown.src,
    serviceType: "Intercity Transfer",
    areaServed: "العلا والرياض",
    render: (p) => <AlulaRiyadhRouteView locale="ar" {...p} />,
  },
  "riyadh-to-alula": {
    h1: RAL_AR.h1,
    summary: RAL_AR.summary,
    faqs: RAL_FAQS_AR,
    reviewed: RAL_REVIEWED,
    image: RAL_PHOTOS.hegra.src,
    serviceType: "Intercity Transfer",
    areaServed: "الرياض والعلا",
    render: (p) => <RiyadhAlulaRouteView locale="ar" {...p} />,
  },
  "khobar-to-dammam-airport": {
    h1: KDB_AR.h1,
    summary: KDB_AR.summary,
    faqs: KDB_FAQS_AR,
    reviewed: KDB_REVIEWED,
    image: KDB_PHOTOS.skyline.src,
    serviceType: "Airport Transfer",
    areaServed: "الخبر",
    render: (p) => <KhobarDmmRouteView locale="ar" {...p} />,
  },
  "dammam-airport-to-khobar": {
    h1: DKB_AR.h1,
    summary: DKB_AR.summary,
    faqs: DKB_FAQS_AR,
    reviewed: DKB_REVIEWED,
    image: DKB_PHOTOS.waterTower.src,
    serviceType: "Airport Transfer",
    areaServed: "الخبر",
    render: (p) => <DmmKhobarRouteView locale="ar" {...p} />,
  },
  "riyadh-to-jubail": {
    h1: RJB_AR.h1,
    summary: RJB_AR.summary,
    faqs: RJB_FAQS_AR,
    reviewed: RJB_REVIEWED,
    image: RJB_PHOTOS.marina.src,
    serviceType: "Intercity Transfer",
    areaServed: "الجبيل",
    render: (p) => <RiyadhJubailRouteView locale="ar" {...p} />,
  },
  "qassim-to-riyadh": {
    h1: QRY_AR.h1,
    summary: QRY_AR.summary,
    faqs: QRY_FAQS_AR,
    reviewed: QRY_REVIEWED,
    image: QRY_PHOTOS.highway.src,
    serviceType: "Intercity Transfer",
    areaServed: "الرياض",
    render: (p) => <QassimRiyadhRouteView locale="ar" {...p} />,
  },
  "dammam-to-hofuf": {
    h1: DHF_AR.h1,
    summary: DHF_AR.summary,
    faqs: DHF_FAQS_AR,
    reviewed: DHF_REVIEWED,
    image: DHF_PHOTOS.palms.src,
    serviceType: "Intercity Transfer",
    areaServed: "الهفوف",
    render: (p) => <DammamHofufRouteView locale="ar" {...p} />,
  },
  "hofuf-to-dammam": {
    h1: HFD_AR.h1,
    summary: HFD_AR.summary,
    faqs: HFD_FAQS_AR,
    reviewed: HFD_REVIEWED,
    image: HFD_PHOTOS.marjan.src,
    serviceType: "Intercity Transfer",
    areaServed: "الدمام",
    render: (p) => <HofufDammamRouteView locale="ar" {...p} />,
  },
  "taif-airport-to-makkah": {
    h1: TAM_AR.h1,
    summary: TAM_AR.summary,
    faqs: TAM_FAQS_AR,
    reviewed: TAM_REVIEWED,
    image: TAM_PHOTOS.pilgrims.src,
    serviceType: "Airport Transfer",
    areaServed: "مطار الطائف الدولي ومكة المكرمة",
    render: (p) => <TifMakkahRouteView locale="ar" {...p} />,
  },
  "alula-airport-to-tabuk": {
    h1: UTB_AR.h1,
    summary: UTB_AR.summary,
    faqs: UTB_FAQS_AR,
    reviewed: UTB_REVIEWED,
    image: UTB_PHOTOS.castle.src,
    serviceType: "Airport Transfer",
    areaServed: "مطار العلا الدولي وتبوك",
    render: (p) => <UlhTabukRouteView locale="ar" {...p} />,
  },
  "dammam-airport-to-riyadh": {
    h1: DMR_AR.h1,
    summary: DMR_AR.summary,
    faqs: DMR_FAQS_AR,
    reviewed: DMR_REVIEWED,
    image: DMR_PHOTOS.night.src,
    serviceType: "Airport Transfer",
    areaServed: "مطار الملك فهد الدولي والرياض",
    render: (p) => <DmmRiyadhRouteView locale="ar" {...p} />,
  },
  "riyadh-airport-to-dammam": {
    h1: RDM_AR.h1,
    summary: RDM_AR.summary,
    faqs: RDM_FAQS_AR,
    reviewed: RDM_REVIEWED,
    image: RDM_PHOTOS.marjan.src,
    serviceType: "Airport Transfer",
    areaServed: "مطار الملك خالد الدولي والدمام",
    render: (p) => <RuhDammamRouteView locale="ar" {...p} />,
  },
  "al-khobar-to-doha": {
    h1: K2Q_AR.h1,
    summary: K2Q_AR.summary,
    faqs: K2Q_FAQS_AR,
    reviewed: K2Q_REVIEWED,
    image: K2Q_PHOTOS.doha.src,
    serviceType: "Cross-border Transfer",
    areaServed: "الخبر والدوحة",
    render: (p) => <KhobarDohaRouteView locale="ar" {...p} />,
  },
  "doha-to-al-khobar": {
    h1: Q2K_AR.h1,
    summary: Q2K_AR.summary,
    faqs: Q2K_FAQS_AR,
    reviewed: Q2K_REVIEWED,
    image: Q2K_PHOTOS.lawns.src,
    serviceType: "Cross-border Transfer",
    areaServed: "الدوحة والخبر",
    render: (p) => <DohaKhobarRouteView locale="ar" {...p} />,
  },
  "manama-to-dammam": {
    h1: M2D_AR.h1,
    summary: M2D_AR.summary,
    faqs: M2D_FAQS_AR,
    reviewed: M2D_REVIEWED,
    image: M2D_PHOTOS.marjan.src,
    serviceType: "Cross-border Transfer",
    areaServed: "البحرين والدمام",
    render: (p) => <ManamaDammamRouteView locale="ar" {...p} />,
  },
  "bahrain-to-khobar": {
    h1: BKH_AR.h1,
    summary: BKH_AR.summary,
    faqs: BKH_FAQS_AR,
    reviewed: BKH_REVIEWED,
    image: BKH_PHOTOS.causeway.src,
    serviceType: "Cross-border Transfer",
    areaServed: "البحرين والخبر",
    render: (p) => <BahKhobarRouteView locale="ar" {...p} />,
  },
  "airport-transfers": {
    h1: AT_AR.h1,
    summary: AT_AR.summary,
    faqs: AT_FAQS_AR,
    reviewed: AT_REVIEWED,
    image: AT_PHOTOS.hero.src,
    serviceType: "Airport Transfer",
    areaServed: "المملكة العربية السعودية",
    render: (p) => <AirportHubView locale="ar" {...p} />,
  },
  "ziyarat-taxi-service": {
    h1: ZS_AR.h1,
    summary: ZS_AR.intro,
    faqs: ZS_FAQS_AR,
    reviewed: ZS_REVIEWED,
    image: ZS_PHOTOS.nour.src,
    serviceType: "Ziyarat transfer",
    areaServed: "مكة المكرمة والمدينة المنورة",
    render: (p) => <ZiyaratServiceHub locale="ar" {...p} />,
  },
  "taxi-service/dammam": {
    h1: DMC_AR.h1,
    summary: DMC_AR.summary,
    faqs: DMC_FAQS_AR,
    reviewed: DMC_REVIEWED,
    image: DMC_PHOTOS.marjan.src,
    serviceType: "City Taxi Service",
    areaServed: "الدمام",
    render: (p) => <DammamCityView locale="ar" {...p} />,
  },
  "khobar-to-bahrain": {
    h1: KB_AR.h1,
    summary: KB_AR.summary,
    faqs: KB_FAQS_AR,
    reviewed: KB_REVIEWED,
    image: KB_PHOTOS.hero.src,
    serviceType: "Cross-border Transfer",
    areaServed: "الخبر والبحرين",
    render: (p) => <KhobarBahrainRouteView locale="ar" {...p} />,
  },
  "makkah-to-taif": {
    h1: MKT_AR.h1,
    summary: MKT_AR.summary,
    faqs: MKT_FAQS_AR,
    reviewed: MKT_REVIEWED,
    image: MKT_PHOTOS.dakka.src,
    serviceType: "Intercity Transfer",
    areaServed: "مكة المكرمة والطائف",
    render: (p) => <MakkahTaifRouteView locale="ar" {...p} />,
  },
  "taif-to-makkah": {
    h1: TFM_AR.h1,
    summary: TFM_AR.summary,
    faqs: TFM_FAQS_AR,
    reviewed: TFM_REVIEWED,
    image: TFM_PHOTOS.hada.src,
    serviceType: "Intercity Transfer",
    areaServed: "الطائف ومكة المكرمة",
    render: (p) => <TaifMakkahRouteView locale="ar" {...p} />,
  },
  "taif-to-jeddah": {
    h1: TJD_AR.h1,
    summary: TJD_AR.summary,
    faqs: TJD_FAQS_AR,
    reviewed: TJD_REVIEWED,
    image: TJD_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "جدة",
    render: (p) => <TaifJeddahRouteView locale="ar" {...p} />,
  },
  "dammam-to-khobar": {
    h1: DKH_AR.h1,
    summary: DKH_AR.summary,
    faqs: DKH_FAQS_AR,
    reviewed: DKH_REVIEWED,
    image: DKH_PHOTOS.waterTower.src,
    serviceType: "Intercity Transfer",
    areaServed: "الخبر",
    render: (p) => <DammamKhobarRouteView locale="ar" {...p} />,
  },
  "khobar-to-dammam": {
    h1: KHD_AR.h1,
    summary: KHD_AR.summary,
    faqs: KHD_FAQS_AR,
    reviewed: KHD_REVIEWED,
    image: KHD_PHOTOS.marjan.src,
    serviceType: "Intercity Transfer",
    areaServed: "الدمام",
    render: (p) => <KhobarDammamRouteView locale="ar" {...p} />,
  },
  "riyadh-to-hofuf": {
    h1: RHF_AR.h1,
    summary: RHF_AR.summary,
    faqs: RHF_FAQS_AR,
    reviewed: RHF_REVIEWED,
    image: RHF_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "الهفوف",
    render: (p) => <RiyadhHofufRouteView locale="ar" {...p} />,
  },
  "hofuf-to-riyadh": {
    h1: HFR_AR.h1,
    summary: HFR_AR.summary,
    faqs: HFR_FAQS_AR,
    reviewed: HFR_REVIEWED,
    image: HFR_PHOTOS.hero.src,
    serviceType: "Intercity Transfer",
    areaServed: "الرياض",
    render: (p) => <HofufRiyadhRouteView locale="ar" {...p} />,
  },
  "madinah-to-alula": {
    h1: MAL_AR.h1,
    summary: MAL_AR.summary,
    faqs: MAL_FAQS_AR,
    reviewed: MAL_REVIEWED,
    image: MAL_PHOTOS.valley.src,
    serviceType: "Intercity Transfer",
    areaServed: "العلا",
    render: (p) => <MadinahAlulaRouteView locale="ar" {...p} />,
  },
  "alula-to-madinah": {
    h1: ALM_AR.h1,
    summary: ALM_AR.summary,
    faqs: ALM_FAQS_AR,
    reviewed: ALM_REVIEWED,
    image: ALM_PHOTOS.plaza.src,
    serviceType: "Intercity Transfer",
    areaServed: "المدينة المنورة",
    render: (p) => <AlulaMadinahRouteView locale="ar" {...p} />,
  },
  "alula-airport-to-madinah": {
    h1: ULM_AR.h1,
    summary: ULM_AR.summary,
    faqs: ULM_FAQS_AR,
    reviewed: ULM_REVIEWED,
    image: ULM_PHOTOS.wadi.src,
    serviceType: "Airport Transfer",
    areaServed: "المدينة المنورة",
    render: (p) => <UlhMadinahRouteView locale="ar" {...p} />,
  },
};

/** The Arabic page for a rebuilt route, with its schema, or null when the route has no custom layout. */
export function ArCustomRoutePage({ enSlug, crumbs, path }: { enSlug: string; crumbs: Crumb[]; path: string }) {
  const r = AR_CUSTOM_ROUTES[enSlug];
  if (!r) return null;
  const pageUrl = absoluteUrl(path);
  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: r.h1,
            description: r.summary,
            inLanguage: "ar",
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            about: { "@id": `${pageUrl}#service` },
            dateModified: r.reviewed,
            primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(r.image) },
          },
          {
            ...serviceSchema({ name: r.h1, description: r.summary, path, serviceType: r.serviceType, areaServed: r.areaServed, dateModified: r.reviewed }),
            "@id": `${pageUrl}#service`,
            hasOfferCatalog: { "@id": `${pageUrl}#fares` },
          },
          faqSchema(r.faqs),
        ]}
      />
      {r.render({ crumbs, path, faqs: r.faqs })}
    </>
  );
}
