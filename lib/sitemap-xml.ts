import type { SitemapEntry } from "@/lib/sitemap-entries";

// XML for the split sitemap (app/sitemap.xml/route.ts + app/sitemaps/[file]/route.ts).
// Same output as Next's metadata sitemap: <loc>, <xhtml:link> hreflang pairs,
// <lastmod>, <changefreq>, <priority>.

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export function isoDate(d: string | Date | undefined): string | undefined {
  if (!d) return undefined;
  return typeof d === "string" ? d : d.toISOString();
}

export function urlsetXml(entries: SitemapEntry[]): string {
  const rows = entries.map((e) => {
    const langs = e.alternates?.languages ?? {};
    const links = Object.entries(langs)
      .filter(([, href]) => typeof href === "string")
      .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${esc(lang)}" href="${esc(href as string)}" />`)
      .join("\n");
    const lastmod = isoDate(e.lastModified as string | Date | undefined);
    return [
      "<url>",
      `<loc>${esc(e.url)}</loc>`,
      links,
      lastmod ? `<lastmod>${esc(lastmod)}</lastmod>` : "",
      e.changeFrequency ? `<changefreq>${e.changeFrequency}</changefreq>` : "",
      e.priority !== undefined ? `<priority>${e.priority}</priority>` : "",
      "</url>",
    ]
      .filter(Boolean)
      .join("\n");
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join("\n")}\n</urlset>\n`;
}

export function sitemapIndexXml(items: { loc: string; lastmod?: string }[]): string {
  const rows = items.map(
    (i) => `<sitemap>\n<loc>${esc(i.loc)}</loc>${i.lastmod ? `\n<lastmod>${esc(i.lastmod)}</lastmod>` : ""}\n</sitemap>`
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</sitemapindex>\n`;
}

/** Latest lastmod in a section (string dates are YYYY-MM-DD or ISO, so they sort as text). */
export function latestLastmod(entries: SitemapEntry[]): string | undefined {
  let best: string | undefined;
  for (const e of entries) {
    const d = isoDate(e.lastModified as string | Date | undefined);
    if (d && (!best || d > best)) best = d;
  }
  return best;
}

export const XML_HEADERS = { "Content-Type": "application/xml; charset=utf-8" };
