#!/usr/bin/env node
/**
 * Keeps data/page-lastmod.json honest: one entry per prerendered page with a
 * fingerprint of its real content and the date that content last changed.
 * app/sitemap.ts reads it for <lastmod>, so a deploy that does not change a
 * page no longer tells Google the page changed (before 8 Dec 2026 every URL got
 * the deploy time, which teaches Google to ignore lastmod).
 *
 * Run after `npm run build`, before committing:
 *   npm run build && npm run lastmod
 * Optional: --date=YYYY-MM-DD (defaults to today, UTC).
 *
 * Fingerprint = page <title> + meta description + the visible text of <main>.
 * Header/footer, scripts, build ids and markup-only changes are ignored, so
 * only real content edits move a page's date.
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();
const APP = join(ROOT, ".next", "server", "app");
const OUT = join(ROOT, "data", "page-lastmod.json");
const SKIP = new Set(["/_not-found", "/_global-error", "/404", "/500"]);

const arg = process.argv.find((a) => a.startsWith("--date="));
const today = arg ? arg.slice(7) : new Date().toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error(`Bad --date: ${today}`);
if (!existsSync(APP)) throw new Error("No .next/server/app — run `npm run build` first.");

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}

function urlPath(file) {
  let rel = relative(APP, file).split(sep).join("/").replace(/\.html$/, "");
  // Route groups like "(main)" are not part of the URL.
  rel = rel.split("/").filter((s) => !(s.startsWith("(") && s.endsWith(")"))).join("/");
  if (rel === "index") return "/";
  return `/${rel}`;
}

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, " ");

function fingerprint(html) {
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) ?? [])[1] ?? "";
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) ?? [])[1] ?? "";
  let main = (html.match(/<main[\s\S]*?<\/main>/) ?? [])[0] ?? html;
  main = main.replace(/<(script|style|template|noscript)[\s\S]*?<\/\1>/g, " ").replace(/<!--[\s\S]*?-->/g, " ");
  const text = decode(main.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
  return createHash("sha1").update(`${decode(title)}\n${decode(desc)}\n${text}`).digest("hex").slice(0, 16);
}

const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
const next = {};
let changed = 0, added = 0;
for (const file of walk(APP)) {
  const path = urlPath(file);
  if (SKIP.has(path) || path.startsWith("/admin") || path.startsWith("/api")) continue;
  const h = fingerprint(readFileSync(file, "utf8"));
  const old = prev[path];
  if (!old) { next[path] = { d: today, h }; added++; }
  else if (old.h !== h) { next[path] = { d: today, h }; changed++; }
  else next[path] = old;
}
const sorted = Object.fromEntries(Object.keys(next).sort().map((k) => [k, next[k]]));
writeFileSync(OUT, `${JSON.stringify(sorted, null, 0).replace(/},"/g, '},\n"')}\n`);
const removed = Object.keys(prev).filter((k) => !(k in next)).length;
console.log(`page-lastmod: ${Object.keys(next).length} pages · ${changed} changed · ${added} new · ${removed} gone · date ${today}`);
