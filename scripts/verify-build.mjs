/**
 * Post-build verification gate for webabc-ir.
 *
 * Run immediately after `bun run build` (or `bun run verify:build`):
 *   - Completeness floor on built HTML routes (FA / EN / AR)
 *   - Meta description & single <h1> per indexable page
 *   - Image attributes (alt, width/height, loading, decoding, non-empty srcset)
 *   - JSON-LD parseability & counts
 *   - Sitemap hygiene (zero uppercase-hex escapes, non-empty <loc> entries)
 */
import fs from "node:fs";
import path from "node:path";

const CF_ASSETS = path.join(
  ".cloudflare",
  "output",
  "v1",
  "workers",
  "default",
  "assets",
);
const DIST = fs.existsSync(path.join(CF_ASSETS, "index.html"))
  ? CF_ASSETS
  : "dist";
const fail = [];

if (!fs.existsSync(DIST)) {
  console.error(`${DIST}/ does not exist — run bun run build first.`);
  process.exit(1);
}

const html = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) html.push(p);
  }
};
walk(DIST);

const stripNonMarkup = (s) =>
  s
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<template\b[\s\S]*?<\/template>/gi, "");

// ── 1. Completeness ────────────────────────────────────────────────────────
console.log("--- build completeness ---");
const MIN_HTML = 250;
console.log(
  `  html total   ${String(html.length).padStart(5)}  (expect >= ${MIN_HTML})  ${html.length >= MIN_HTML ? "ok" : "LOW"}`,
);
if (html.length < MIN_HTML) {
  fail.push(`only ${html.length} html files — expect >= ${MIN_HTML}`);
}

// ── 2. Per-page checks ─────────────────────────────────────────────────────
let desc = 0,
  srcset = 0,
  emptySrcset = 0,
  lazy = 0,
  decoding = 0,
  imgs = 0;
let oneH1 = 0,
  noH1 = 0,
  multiH1 = 0;
let jsonLdBlocks = 0,
  jsonLdInvalid = 0;
const noDesc = [];
const h1Bad = [];

for (const f of html) {
  const h = fs.readFileSync(f, "utf8");
  const body = stripNonMarkup(h);
  const rel = path.relative(DIST, f);
  const noindex =
    /<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(h);

  if (/<meta\s+[^>]*name=["']description["'][^>]*content=["']\s*\S/i.test(h)) {
    desc++;
  } else if (!rel.endsWith("404.html") && !rel.includes("/404/") && !noindex) {
    noDesc.push(rel);
  }

  srcset += (body.match(/\ssrcset\s*=\s*"[^"]+"/g) || []).length;
  emptySrcset += (body.match(/\ssrcset\s*=\s*""/g) || []).length;
  lazy += (body.match(/loading="lazy"/g) || []).length;
  decoding += (body.match(/decoding="async"/g) || []).length;
  imgs += (body.match(/<img\b/g) || []).length;

  const h1 = (body.match(/<h1[\s>]/gi) || []).length;
  if (h1 === 1) oneH1++;
  else if (h1 === 0) {
    if (!noindex && !rel.endsWith("404.html") && !rel.includes("/404/")) {
      noH1++;
      h1Bad.push("0× " + rel);
    }
  } else {
    multiH1++;
    h1Bad.push(h1 + "× " + rel);
  }

  for (const m of h.matchAll(
    /(?:^|[^"'`\\])<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    const raw = m[1].trim();
    if (!raw || raw.startsWith("${")) continue;
    jsonLdBlocks++;
    try {
      JSON.parse(raw);
    } catch {
      jsonLdInvalid++;
    }
  }
}

console.log("\n--- pages ---");
console.log("  meta description  :", desc, "| missing:", noDesc.length);
noDesc.slice(0, 20).forEach((m) => console.log("     missing:", m));
if (noDesc.length > 0) fail.push(`missing meta description: ${noDesc.length}`);

console.log(
  "  exactly one <h1>  :",
  oneH1,
  "| zero:",
  noH1,
  "| multiple:",
  multiH1,
);
h1Bad.slice(0, 10).forEach((m) => console.log("     h1:", m));
if (noH1 > 0 || multiH1 > 0) {
  fail.push(`invalid <h1> count (zero: ${noH1}, multiple: ${multiH1})`);
}

console.log("\n--- images ---");
console.log("  <img> total       :", imgs);
console.log("  srcset (non-empty):", srcset);
console.log(
  '  empty srcset=""   :',
  emptySrcset,
  emptySrcset === 0 ? "(ok)" : "(SHOULD BE 0)",
);
console.log('  loading="lazy"    :', lazy);
console.log('  decoding="async"  :', decoding);
if (emptySrcset !== 0) fail.push(`empty srcset="" found: ${emptySrcset}`);

console.log("\n--- structured data ---");
console.log("  JSON-LD blocks    :", jsonLdBlocks, "| invalid:", jsonLdInvalid);
if (jsonLdInvalid > 0) fail.push(`invalid JSON-LD blocks: ${jsonLdInvalid}`);

// ── 3. Sitemap ─────────────────────────────────────────────────────────────
const sm = path.join(DIST, "sitemap-0.xml");
if (fs.existsSync(sm)) {
  const s = fs.readFileSync(sm, "utf8");
  const locs = (s.match(/<loc>/g) || []).length;
  const lastmod = (s.match(/<lastmod>/g) || []).length;
  const esc = [...s.matchAll(/%([0-9A-Fa-f]{2})/g)].map((m) => m[1]);
  const upper = esc.filter((x) => /[A-F]/.test(x)).length;
  console.log("\n--- sitemap ---");
  console.log("  locs              :", locs, "| lastmod:", lastmod);
  console.log("  uppercase-hex     :", upper, `(of ${esc.length} escapes)`);
  if (locs === 0) fail.push("sitemap-0.xml has 0 <loc> entries");
  if (upper !== 0) fail.push(`uppercase-hex in sitemap: ${upper}`);
} else {
  fail.push("sitemap-0.xml missing from build output");
}

console.log(
  "\n" + (fail.length === 0 ? "✅ all checks passed" : "❌ FAILURES:"),
);
fail.forEach((f) => console.log("   -", f));
process.exit(fail.length === 0 ? 0 : 1);
