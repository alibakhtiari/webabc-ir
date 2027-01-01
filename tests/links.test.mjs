/**
 * Built-HTML internal link integrity test for webabc-ir.
 *
 * Ensures every root-relative <a href="/..."> in built HTML resolves to a
 * real built page or static asset (excluding Worker API/dynamic endpoints).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CF_ASSETS = path.join(
  ROOT,
  ".cloudflare",
  "output",
  "v1",
  "workers",
  "default",
  "assets",
);
const DIST = fs.existsSync(path.join(CF_ASSETS, "index.html"))
  ? CF_ASSETS
  : path.join(ROOT, "dist");
const HAS_DIST = fs.existsSync(path.join(DIST, "index.html"));

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

test("all internal <a href> links resolve to built pages or assets", (t) => {
  if (!HAS_DIST) return t.skip("dist/ not built — run bun run build");

  const allFiles = walk(DIST);
  const routes = new Set();
  for (const f of allFiles) {
    const rel = "/" + path.relative(DIST, f).replace(/\\/g, "/");
    routes.add(rel);
    if (rel.endsWith("/index.html")) {
      const dirRoute = rel.slice(0, -"/index.html".length) || "/";
      routes.add(dirRoute);
      if (dirRoute !== "/") routes.add(dirRoute + "/");
    }
  }

  const broken = [];
  for (const f of allFiles.filter((p) => p.endsWith(".html"))) {
    const html = fs
      .readFileSync(f, "utf8")
      .replace(/<script\b[\s\S]*?<\/script>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "");
    const relFile = path.relative(DIST, f);
    for (const m of html.matchAll(/<a\b[^>]*\shref=["'](\/[^"'#?]*)["']/gi)) {
      const raw = m[1];
      if (
        raw.startsWith("//") ||
        raw.startsWith("/api/") ||
        raw.startsWith("/cdn-cgi/")
      )
        continue;
      let decoded = raw;
      try {
        decoded = decodeURI(raw);
      } catch {
        // keep raw
      }
      if (!routes.has(raw) && !routes.has(decoded)) {
        broken.push(`${relFile} -> ${raw}`);
      }
    }
  }

  assert.deepEqual(
    broken.slice(0, 30),
    [],
    `broken internal links (${broken.length}):\n${broken.slice(0, 30).join("\n")}`,
  );
});
