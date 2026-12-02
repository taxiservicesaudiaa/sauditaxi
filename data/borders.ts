import type { Faq } from "@/data/faqs";
import type { GalleryImage } from "@/components/sections/ImageGallery";
import { borderGuides } from "@/data/border-guides";

export interface Border {
  slug: string;
  /** Display name of the crossing. */
  name: string;
  /** Neighbouring country. */
  country: string;
  /** Name of the physical crossing point. */
  crossing: string;
  intro: string;
  about: string;
  /** Common Saudi pickup cities for this border (display strings). */
  pickupCities: string[];
  /** Practical notes — used for unique content. */
  notes: string[];
  /** City slugs for internal linking. */
  relatedCitySlugs: string[];
  /**
   * Route slugs for popular cross-border transfers via this crossing.
   * Renders a dedicated RouteGrid section on the border landing page.
   */
  popularRoutes?: string[];
  metaTitle?: string;
  metaDescription?: string;
  /** Optional hero image override + alt; falls back to a themed scene. */
  heroImage?: string;
  heroAlt?: string;
  /** Rich long-form guide sections (paragraphs may contain inline <a> links). */
  sections?: { heading: string; paragraphs: string[] }[];
  /** Border-specific FAQs (overrides the generated defaults; capped at 6). */
  faqs?: Faq[];
  /** Target keywords for this page (documentation/reference only). */
  keywords?: string[];
  /** Optional gallery images (rendered only once files are added). */
  images?: GalleryImage[];
  /** ISO date this page's content was last substantively reviewed. */
  lastUpdated?: string;
}

const baseBorders: Border[] = [
  {
    slug: "bahrain-causeway",
    name: "Bahrain Causeway Transfer",
    country: "Bahrain",
    crossing: "King Fahd Causeway",
    intro:
      "Private taxi transfers across the King Fahd Causeway between Saudi Arabia's Eastern Province and Bahrain.",
    about:
      "The King Fahd Causeway is the 25 km road link between Al Khobar and Bahrain, with border checks on Passport Island. On every causeway transfer, in either direction, the same driver and car go the whole way. We work 24/7, and the causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation.",
    pickupCities: ["Khobar", "Dammam", "Jubail", "Hofuf"],
    notes: [
      "Crosses the 25 km King Fahd Causeway",
      "Valid passport and visa required",
      "Allow extra time for immigration at both sides",
      "Same driver and car all the way, in either direction",
    ],
    relatedCitySlugs: ["khobar", "dammam", "jubail", "hofuf"],
    popularRoutes: [
      "dammam-to-bahrain",
      "khobar-to-bahrain",
      "dammam-airport-to-bahrain",
    ],
    metaTitle: "King Fahd Causeway Transfer | Saudi Arabia to Bahrain, One Car",
    metaDescription:
      "Private car across the King Fahd Causeway, same driver the whole way, 24/7: Khobar, Dammam or Riyadh to Bahrain and back. Toll and permits in your quote.",
  },
  {
    slug: "qatar-border",
    name: "Qatar Border Transfer",
    country: "Qatar",
    crossing: "Salwa Border Crossing",
    intro:
      "Private long-distance taxi transfers to the Salwa border crossing between Saudi Arabia and Qatar.",
    about:
      "The Salwa crossing is the main land gateway to Qatar. Our private Qatar border transfer drives you from Riyadh, Dammam, or Hofuf across the desert to Salwa, with comfortable vehicles and planned rest stops for the long journey.",
    pickupCities: ["Riyadh", "Dammam", "Hofuf", "Khobar"],
    notes: [
      "Drop-off at the Salwa border crossing",
      "Valid travel documents required",
      "Long desert journey with rest stops",
      "Onward Qatar transport arranged separately",
    ],
    relatedCitySlugs: ["riyadh", "dammam", "hofuf"],
    popularRoutes: [
      "riyadh-to-qatar-border",
      "dammam-to-qatar-border",
    ],
    metaTitle: "Saudi Arabia to Qatar Border Transfer | Private Car to Salwa",
    metaDescription:
      "Private road transfer from Riyadh, Dammam, Khobar or Hofuf to the Saudi side of Salwa Border Crossing (Qatar side: Abu Samra). Onward Qatar travel is arranged separately. Request a quotation.",
  },
  {
    slug: "uae-border",
    name: "UAE Border Transfer",
    country: "United Arab Emirates",
    crossing: "Al Batha Border Crossing",
    intro:
      "Private long-distance taxi transfers toward the UAE via the Al Batha border crossing.",
    about:
      "The Al Batha crossing connects the Eastern Province to the UAE. Our private UAE border transfer drives you from Dammam, Khobar, or Hofuf to Al Batha for onward travel to Abu Dhabi and Dubai, with comfortable vehicles for the long route.",
    pickupCities: ["Dammam", "Khobar", "Hofuf", "Riyadh"],
    notes: [
      "Drop-off at the Al Batha border crossing",
      "Valid passport and UAE visa required",
      "Long journey with planned rest stops",
      "Onward UAE transport arranged separately",
    ],
    relatedCitySlugs: ["dammam", "khobar", "hofuf"],
    metaTitle: "Saudi Arabia to UAE Border Transfer | Private Car to Al Batha",
    metaDescription:
      "Private road transfer from Dammam, Khobar, Hofuf or Riyadh to the Saudi side of Al Batha Border Crossing (UAE side: Al Ghuwaifat). Onward UAE travel is arranged separately. Request a quotation.",
  },
  {
    slug: "kuwait-border",
    name: "Kuwait Border Transfer",
    country: "Kuwait",
    crossing: "Al Khafji / Nuwaiseeb Border Crossing",
    intro:
      "Private long-distance taxi transfers to the Kuwait border via the Al Khafji crossing.",
    about:
      "The Al Khafji crossing on the northern Gulf coast links Saudi Arabia to Kuwait. Our private Kuwait border transfer drives you from Dammam, Jubail, or Riyadh to the crossing, with comfortable vehicles for the northern desert route.",
    pickupCities: ["Dammam", "Jubail", "Khobar", "Riyadh"],
    notes: [
      "Drop-off at the Al Khafji border crossing",
      "Valid passport and Kuwait visa required",
      "Northern desert route with rest stops",
      "Onward Kuwait transport arranged separately",
    ],
    relatedCitySlugs: ["dammam", "jubail", "khobar"],
    metaTitle: "Saudi Arabia to Kuwait Border Transfer – Private Car",
    metaDescription:
      "Private taxi to the Al Khafji border crossing between Saudi Arabia and Kuwait from Dammam, Jubail, and the Eastern Province. Fixed price.",
  },
  {
    slug: "jordan-border",
    name: "Jordan Border Transfer",
    country: "Jordan",
    crossing: "Al Haditha / Al Durra Border Crossing",
    intro:
      "Private long-distance taxi transfers toward Jordan via the Al Haditha border crossing in the north.",
    about:
      "The Al Haditha crossing links northern Saudi Arabia to Jordan. Our private Jordan border transfer drives you from Tabuk, Hail, or Riyadh to the crossing for onward travel to Amman and Aqaba, with comfortable vehicles for the long northern route.",
    pickupCities: ["Tabuk", "Hail", "Riyadh", "AlUla"],
    notes: [
      "Drop-off at the Al Haditha border crossing",
      "Valid passport and Jordan visa required",
      "Long northern desert journey with rest stops",
      "Onward Jordan transport arranged separately",
    ],
    relatedCitySlugs: ["tabuk", "hail", "alula"],
    metaTitle: "Saudi Arabia to Jordan Border Transfer | Al Haditha & Al Durra",
    metaDescription:
      "Private road transfer from Tabuk, Hail, Riyadh or AlUla to the Saudi side of the Jordan border: Al Haditha for Amman or Al Durra near Haql for Aqaba. Request a quotation.",
  },
];

/** Base border records enriched with long-form guide content by slug. */
export const borders: Border[] = baseBorders.map((b) => ({
  ...b,
  ...borderGuides[b.slug],
}));

export const borderMap: Record<string, Border> = Object.fromEntries(
  borders.map((b) => [b.slug, b])
);

export function getBorder(slug: string): Border | undefined {
  return borderMap[slug];
}
