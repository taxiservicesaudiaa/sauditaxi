/**
 * Licensed photos shared by the Makkah transfer pages (reports 81+). All from
 * Wikimedia Commons; every photo is listed on /image-credits via
 * data/photo-credits.ts ("Makkah transfer pages"). Hub-only photos live in
 * data/makkah-city-hub.ts and are re-exported here for reuse.
 */
import { MKK_PHOTOS } from "@/data/makkah-city-hub";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";
import { JPORT_PHOTOS } from "@/data/jeddah-port-to-airport";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { TAIF_PHOTOS } from "@/data/jeddah-to-taif-route";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { PHOTOS as ABHA_PHOTOS } from "@/data/riyadh-to-abha-route";
import { TABUK_ALULA_PHOTOS } from "@/data/tabuk-to-alula-route";
import { YANBU_PHOTOS } from "@/data/riyadh-to-yanbu-route";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type MPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const cr = (author: string, licence: string, licenceUrl: string | undefined, file: string): Credit => ({
  title: file.replace(/\.(jpe?g|png)$/i, ""),
  author,
  licence,
  ...(licenceUrl ? { licenceUrl } : {}),
  source: commons(file),
});

/** New photos added for the Makkah transfer pages. */
export const MAKKAH_EXTRA_PHOTOS = {
  gate: {
    src: "/images/makkah/makkah-gate-jeddah-road.webp",
    alt: "The Quran Gate arch over the highway at the entrance to Makkah on the road from Jeddah",
    caption: "The Makkah gate on the road from Jeddah",
    w: 1400, h: 1185,
    credit: cr("Aboluay", "CC BY-SA 4.0", BYSA4, "Mecca.jpg"),
  },
  plaza: {
    src: "/images/makkah/haram-plaza-clock-tower.webp",
    alt: "The plaza outside the Grand Mosque in Makkah with the Clock Tower and hotel towers rising behind",
    caption: "The plaza by the Haram and the Clock Tower",
    w: 1400, h: 1050,
    credit: cr("King Eliot", "CC BY-SA 4.0", BYSA4, "Haram Piaza.jpg"),
  },
  arches: {
    src: "/images/makkah/grand-mosque-arches.webp",
    alt: "Rows of carved arches and hanging lanterns inside the Grand Mosque in Makkah",
    caption: "Arches inside the Grand Mosque",
    w: 1400, h: 1050,
    credit: cr("BlackHole360", "CC BY-SA 4.0", BYSA4, "Arches in the great mosque of Mecca..jpg"),
  },
  night: {
    src: "/images/makkah/makkah-at-night.webp",
    alt: "Makkah at night seen from the hills, with the lit Grand Mosque and the Clock Tower under a cloudy sky",
    caption: "Makkah at night",
    w: 1400, h: 933,
    credit: cr("saudipics", "CC BY-SA 4.0", BYSA4, "المسجد الحرام٣.jpg"),
  },
  train: {
    src: "/images/makkah/haramain-train.webp",
    alt: "A white Haramain high-speed train standing at a station platform",
    caption: "A Haramain high-speed train",
    w: 1400, h: 933,
    credit: cr("Glory20", "CC BY-SA 4.0", BYSA4, "قطار الحرمين الشريفين.jpg"),
  },
  station: {
    src: "/images/makkah/haramain-station.webp",
    alt: "The patterned roof and bright concourse of a Haramain high-speed railway station",
    caption: "Inside a Haramain railway station",
    w: 1400, h: 1050,
    credit: cr("amanderson2", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/", "Haramain High Speed Railway Station Interior 2022.jpg"),
  },
  marwa: {
    src: "/images/makkah/clock-tower-from-marwa.webp",
    alt: "The Clock Tower above the Grand Mosque's facade, with pilgrims in the courtyard below",
    caption: "The Clock Tower seen from the Marwa side",
    w: 1400, h: 1050,
    credit: cr("King Eliot", "CC BY-SA 4.0", BYSA4, "Clock Tower Makkah from Marwa.jpg"),
  },
  dhulHulaifah: {
    src: "/images/madinah/dhul-hulaifah-mosque.webp",
    alt: "The white arched entrance and twin minarets of the mosque at Dhul Hulaifah (Abyar Ali), with palms and parked cars in front",
    caption: "The miqat mosque at Dhul Hulaifah (Abyar Ali)",
    w: 1400, h: 1050,
    credit: cr("Aiman titi", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "Abiar Ali.jpg"),
  },
  nabawiGate: {
    src: "/images/madinah/prophets-mosque-gate.webp",
    alt: "A gate of the Prophet's Mosque in Madinah under the large white courtyard umbrellas, with a pilgrim in white walking past",
    caption: "A gate of the Prophet's Mosque, Madinah",
    w: 1400, h: 1050,
    credit: cr("Indonesiagood", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", "Masjid Nabawi (Umroh Ramadhan 2023)-59.jpg"),
  },
  qarnManazil: {
    src: "/images/taif/qarn-al-manazil-miqat.webp",
    alt: "The minaret and courtyard of the miqat mosque at Qarn al-Manazil, with pilgrims in white walking across the square",
    caption: "The miqat mosque at Qarn al-Manazil (As-Sail al-Kabir)",
    w: 1400, h: 1050,
    credit: cr("King Eliot", "CC BY-SA 4.0", BYSA4, "Meeqat Qarn al Manazil.jpg"),
  },
  wadiMuharram: {
    src: "/images/taif/wadi-muharram-miqat.webp",
    alt: "An aerial view of the Wadi Muharram miqat mosque on the mountain road near Taif, ringed by roads and car parks",
    caption: "The Wadi Muharram miqat on the Taif road",
    w: 1400, h: 788,
    credit: cr("Unknown author", "CC BY-SA 4.0", BYSA4, "Miqat Wadi Muharram (2025).jpg"),
  },
  arafat: {
    src: "/images/makkah/arafat-jabal-al-rahmah-pilgrims.webp",
    alt: "Pilgrims in white ihram on the slopes of Jabal al-Rahmah at Arafat, with umbrellas and crowds behind them",
    caption: "Pilgrims on Jabal al-Rahmah, Arafat",
    w: 1400, h: 890,
    credit: cr("Fahad Faisal", "CC BY-SA 4.0", BYSA4, "Jabal-e-Rehmat (Mount of Mercy).jpg"),
  },
  namirah: {
    src: "/images/makkah/masjid-namirah.webp",
    alt: "The long patterned wall and a tall minaret of Masjid Namirah at Arafat beside an empty road",
    caption: "Masjid Namirah, Arafat",
    w: 1400, h: 1050,
    credit: cr("Ilhamnobi", "CC BY-SA 4.0", BYSA4, "Masjid al-Namira.jpg"),
  },
  thawr: {
    src: "/images/makkah/jabal-thawr-road.webp",
    alt: "The rocky peak of Jabal Thawr rising above a road on the southern edge of Makkah",
    caption: "Jabal Thawr from the road",
    w: 1400, h: 1050,
    credit: cr("Abdul Razzaq Phulpot…", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "Jabele thor - panoramio.jpg"),
  },
  mashar: {
    src: "/images/makkah/mashar-al-haram-mosque.webp",
    alt: "The arched cream gateway of Masjid al-Mash'ar al-Haram in Muzdalifah, with its Arabic name above",
    caption: "Masjid al-Mash'ar al-Haram, Muzdalifah",
    w: 1400, h: 934,
    credit: cr("rachmatwhd", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/", "Masy'aril Haram Mosque in Muzdalifah, January 2015.jpg"),
  },
  muzdalifahDawn: {
    src: "/images/makkah/muzdalifah-at-dawn.webp",
    alt: "Pilgrims in white gathered on the plain of Muzdalifah at dawn under tall floodlights, with mountains behind",
    caption: "Dawn at Muzdalifah during Hajj",
    w: 1400, h: 933,
    credit: cr("Arisdp", "CC BY-SA 4.0", BYSA4, "Fajr in Muzdalifah.jpg"),
  },
  minaTents: {
    src: "/images/makkah/mina-tents-overview.webp",
    alt: "Thousands of white tents filling the valley of Mina, seen from a hillside with mountains in the haze",
    caption: "The tents of Mina from the hillside",
    w: 1400, h: 1050,
    credit: cr("Mubeen Rahman", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/", "Mina Overview.JPG"),
  },
  jamarat: {
    src: "/images/makkah/jamarat-bridge-aerial.webp",
    alt: "An aerial view of the multi-level Jamarat Bridge in Mina with its white canopies, ramps and towers",
    caption: "The Jamarat Bridge, Mina",
    w: 1400, h: 933,
    credit: cr("saudipics", "CC BY-SA 4.0", BYSA4, "Jamaraat Bridge 2.jpg"),
  },
  minaStreet: {
    src: "/images/makkah/mina-camps-street.webp",
    alt: "Pilgrims walking along a street between the camps of Mina, with a bare mountain behind",
    caption: "Between the camps of Mina",
    w: 1400, h: 788,
    credit: cr("Aiman titi", "CC BY-SA 4.0", BYSA4, "Mina 2.JPG"),
  },
  mualla: {
    src: "/images/makkah/jannat-al-mualla.webp",
    alt: "Rows of simple unmarked stones in Jannat al-Mu'alla cemetery in Makkah, under a shaded walkway",
    caption: "Jannat al-Mu'alla cemetery",
    w: 1400, h: 788,
    credit: cr("Tubi719", "CC BY-SA 4.0", BYSA4, "Jannat ul Mualla Cemetery.jpg"),
  },
  hiraCave: {
    src: "/images/makkah/cave-of-hira-entrance.webp",
    alt: "Visitors in white caps gathered at the narrow rock entrance of the Cave of Hira, with Arabic calligraphy painted on the stone",
    caption: "At the Cave of Hira",
    w: 1400, h: 935,
    credit: cr("saudipics", "CC BY-SA 4.0", BYSA4, "Hira Cave.jpg"),
  },
  nour2024: {
    src: "/images/makkah/jabal-al-nour-2024.webp",
    alt: "The steep brown peak of Jabal al-Nour against a blue sky, with the path to the Cave of Hira on its slope",
    caption: "Jabal al-Nour",
    w: 1400, h: 1050,
    credit: cr("Kaliper1", "CC BY-SA 4.0", BYSA4, "Jabbal An-Nour (2024).jpg"),
  },
  tuwaiq: {
    src: "/images/riyadh/makkah-road-tuwaiq-escarpment.webp",
    alt: "The Riyadh to Makkah highway cutting down through the pale cliffs of the Tuwaiq Escarpment west of Riyadh",
    caption: "The Makkah road through the Tuwaiq Escarpment",
    w: 1400, h: 1050,
    credit: cr("Tliuska", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "Riyadh-Makkah Road near Tuwaiq Escarpment.JPG"),
  },
  fuelStop: {
    src: "/images/riyadh/highway-40-fuel-stop-dusk.webp",
    alt: "A lit fuel station and shop beside Highway 40 at dusk, with an empty forecourt",
    caption: "A rest stop on Highway 40 at dusk",
    w: 1400, h: 1054,
    credit: cr("Ahmed", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", "GO Gas Station at Highway 40 during sunset.jpg"),
  },
  kaec: {
    src: "/images/kaec/kaec-waterfront.webp",
    alt: "Apartment buildings along the waterfront of King Abdullah Economic City, with palms and a lagoon in front",
    caption: "The waterfront at King Abdullah Economic City",
    w: 1400, h: 933,
    credit: cr("Mrcosch", "CC BY-SA 4.0", BYSA4, "Waterfront King Abdullah Economic City.jpg"),
  },
} satisfies Record<string, MPhoto>;

/** Everything the Makkah pages can use. Jeddah photos carry their own credit groups. */
export const MP = {
  ...MAKKAH_EXTRA_PHOTOS,
  aerial: MKK_PHOTOS.aerial,
  abraj: MKK_PHOTOS.abraj,
  courtyard: MKK_PHOTOS.courtyard,
  nour: MKK_PHOTOS.nour,
  mina: MKK_PHOTOS.mina,
  t1: JPORT_PHOTOS.t1,
  medinaRoad: JPORT_PHOTOS.road,
  jeddahWaterfront: { ...JEDDAH_PHOTOS.waterfront, w: 1600, h: 1067 },
  alBalad: { ...JEDDAH_PHOTOS.gate, w: 1600, h: 1067 },
  jeddahCorniche: { ...JEDDAH_PHOTOS.corniche, w: 1600, h: 1067 },
  fountain: { ...JEDDAH_PHOTOS.fountain, w: 1600, h: 1067 },
  nabawi: MED_PHOTOS.plaza,
  nabawiAerial: MED_PHOTOS.aerial,
  quba: MED_PHOTOS.quba,
  hada: TAIF_PHOTOS.switchbacks,
  hadaHero: TAIF_PHOTOS.hero,
  taifPlateau: TAIF_PHOTOS.plateau,
  shubra: TAIF_PHOTOS.shubra,
  shafa: TAIF_PHOTOS.shafa,
  roses: TAIF_PHOTOS.roses,
  riyadhSkyline: RIYADH_PHOTOS.skyline,
  ruh: RIYADH_PHOTOS.airport,
  soudah: ABHA_PHOTOS.hero,
  rijal: ABHA_PHOTOS.rijal,
  habala: ABHA_PHOTOS.habala,
  abhaCity: ABHA_PHOTOS.city,
  alulaValley: TABUK_ALULA_PHOTOS.valley,
  alulaOldTown: TABUK_ALULA_PHOTOS.oldTown,
  elephant: TABUK_ALULA_PHOTOS.elephant,
  yanbuStreet: YANBU_PHOTOS.street,
  yanbuHouse: YANBU_PHOTOS.house,
  yanbuNight: YANBU_PHOTOS.night,
  jeddahPort: JPORT_PHOTOS.port,
  dammamStreet: BATHA_PHOTOS.dammam,
} as const;

export type MPhotoKey = keyof typeof MP;
