import { absoluteUrl } from "@/lib/site";
import { SITEMAP_SECTIONS, sitemapSections } from "@/lib/sitemap-entries";
import { XML_HEADERS, latestLastmod, sitemapIndexXml } from "@/lib/sitemap-xml";

// /sitemap.xml is a sitemap index (the URL already submitted in Search Console
// and listed in robots.txt). Each section lives at /sitemaps/{id}.xml so the
// Page indexing report can be filtered per section. Prerendered at deploy time.
export const dynamic = "force-static";

export async function GET() {
  const sections = await sitemapSections();
  const body = sitemapIndexXml(
    SITEMAP_SECTIONS.filter((s) => sections[s.id].length > 0).map((s) => ({
      loc: absoluteUrl(`/sitemaps/${s.id}.xml`),
      lastmod: latestLastmod(sections[s.id]),
    }))
  );
  return new Response(body, { headers: XML_HEADERS });
}
