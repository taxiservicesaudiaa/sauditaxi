/**
 * Worker entry (wrangler.jsonc "main"). Wraps the OpenNext-generated worker
 * (.open-next/worker.js, built by `opennextjs-cloudflare build`) with an edge
 * HTML cache and conditional-request (304) support.
 *
 * Why (crawl report, 8 Dec 2026): every page view and every Googlebot fetch ran
 * the full Worker — proxy.ts, then the Next server reading the prerendered page
 * — giving 0.5–2 s responses and occasional Free-plan resource-limit failures
 * (Search Console "Server connectivity: high fail rate"). Prerendered pages only
 * change on deploy, so the finished response can be kept in Cloudflare's Cache
 * API and served without touching Next at all.
 *
 * Rules:
 * - Only GET, https, public pages and /_next/image. Never /admin, /api, the
 *   admin session, or Next's client-navigation (RSC) requests.
 * - Only 200 responses that Next itself marks as shareable (no private /
 *   no-store, no Set-Cookie). Dynamic pages send no-store, so they are skipped.
 * - The cache key includes the deployment version, so every deploy starts with
 *   a clean cache; no purge step needed.
 * - ETag = deployment version + path. Within one deployment a prerendered page
 *   is identical, so a matching If-None-Match gets a 304 with no body.
 * - Last-Modified = deployment time, honoured via If-Modified-Since. Cloudflare
 *   drops ETags from HTML when a zone feature rewrites it (e.g. Email
 *   Obfuscation), so Last-Modified is what crawlers reliably see.
 */
// @ts-expect-error: generated at build time by `opennextjs-cloudflare build`
import openNextWorker from "./.open-next/worker.js";

// Durable Object classes must be re-exported from the entry module.
// @ts-expect-error: generated at build time by `opennextjs-cloudflare build`
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

type Env = { CF_VERSION_METADATA?: { id?: string; timestamp?: string } } & Record<string, unknown>;
type Ctx = { waitUntil(p: Promise<unknown>): void; passThroughOnException?(): void };

const BYPASS_PREFIXES = ["/admin", "/api", "/_next/data"];
const NEXT_CLIENT_HEADERS = ["rsc", "next-router-prefetch", "next-router-state-tree", "next-router-segment-prefetch", "next-action"];

function cacheableRequest(request: Request, url: URL): boolean {
  if (request.method !== "GET") return false;
  if (url.protocol !== "https:" && url.hostname !== "localhost") return false;
  if (BYPASS_PREFIXES.some((p) => url.pathname === p || url.pathname.startsWith(`${p}/`))) return false;
  if (url.searchParams.has("_rsc")) return false;
  if (NEXT_CLIENT_HEADERS.some((h) => request.headers.has(h))) return false;
  if (request.headers.has("authorization")) return false;
  if ((request.headers.get("cookie") ?? "").includes("admin_session=")) return false;
  return true;
}

function cacheableResponse(response: Response): boolean {
  if (response.status !== 200 || response.headers.has("set-cookie")) return false;
  const cc = (response.headers.get("cache-control") ?? "").toLowerCase();
  if (/private|no-store|no-cache/.test(cc)) return false;
  const type = (response.headers.get("content-type") ?? "").toLowerCase();
  // HTML only: /_next/image varies by Accept, so a URL-keyed copy could serve the wrong format.
  return type.startsWith("text/html");
}

/** Small, fast string hash (djb2) — only to make the ETag path-specific. */
function pathHash(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

function etagMatches(header: string | null, etag: string): boolean {
  if (!header) return false;
  const bare = etag.replace(/^W\//, "");
  return header.split(",").some((t) => {
    const v = t.trim();
    return v === "*" || v === etag || v.replace(/^W\//, "") === bare;
  });
}

/** True when the client's copy is current. If-None-Match wins when present (RFC 9110 13.2.2). */
function isFresh(request: Request, etag: string, lastModified: string | null): boolean {
  const inm = request.headers.get("if-none-match");
  if (inm) return etagMatches(inm, etag);
  const ims = Date.parse(request.headers.get("if-modified-since") ?? "");
  if (!lastModified || Number.isNaN(ims)) return false;
  return ims >= Date.parse(lastModified);
}

function notModified(from: Response | null, etag: string, lastModified: string | null): Response {
  const headers = new Headers({ ETag: etag, "x-edge-cache": "304" });
  if (lastModified) headers.set("Last-Modified", lastModified);
  for (const h of ["cache-control", "vary", "content-location", "expires"]) {
    const v = from?.headers.get(h);
    if (v) headers.set(h, v);
  }
  return new Response(null, { status: 304, headers });
}

function withHeaders(response: Response, etag: string, lastModified: string | null, state: string): Response {
  const out = new Response(response.body, response);
  out.headers.set("ETag", etag);
  if (lastModified) out.headers.set("Last-Modified", lastModified);
  out.headers.set("x-edge-cache", state);
  return out;
}

export default {
  async fetch(request: Request, env: Env, ctx: Ctx): Promise<Response> {
    const url = new URL(request.url);
    if (!cacheableRequest(request, url)) return openNextWorker.fetch(request, env, ctx);

    const version = env.CF_VERSION_METADATA?.id ?? "local";
    const etag = `W/"${version.slice(0, 12)}-${pathHash(url.pathname + url.search)}"`;
    const deployedAt = Date.parse(env.CF_VERSION_METADATA?.timestamp ?? "");
    const lastModified = Number.isNaN(deployedAt) ? null : new Date(deployedAt).toUTCString();
    const cache = (caches as unknown as { default: Cache }).default;
    const key = new Request(`${url.origin}${url.pathname}${url.search}${url.search ? "&" : "?"}__edge_v=${encodeURIComponent(version)}`);

    const cached = await cache.match(key);
    if (cached) {
      if (isFresh(request, etag, lastModified)) return notModified(cached, etag, lastModified);
      return withHeaders(cached, etag, lastModified, "HIT");
    }

    const response: Response = await openNextWorker.fetch(request, env, ctx);
    if (!cacheableResponse(response)) return response;

    const stored = withHeaders(response, etag, lastModified, "HIT");
    ctx.waitUntil(cache.put(key, stored.clone()));
    if (isFresh(request, etag, lastModified)) return notModified(stored, etag, lastModified);
    stored.headers.set("x-edge-cache", "MISS");
    return stored;
  },
};
