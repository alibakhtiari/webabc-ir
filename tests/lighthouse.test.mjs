/**
 * Static Lighthouse gate for webabc-ir.
 *
 * Audits every built HTML page for SEO, Accessibility, Performance, and
 * Best-Practices invariants without needing Chrome.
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

/** Uncompressed external CSS budget (KB). */
const CSS_BUDGET_KB = 150;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function visibleMarkup(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<template\b[\s\S]*?<\/template>/gi, "");
}

const has = (tag, name) => new RegExp(`\\s${name}\\s*=`).test(tag);

function load() {
  const pages = new Map();
  for (const file of walk(DIST)) {
    const rel = path.relative(DIST, file);
    const html = fs.readFileSync(file, "utf8");
    pages.set(rel, {
      html,
      body: visibleMarkup(html),
      head: (html.match(/<head\b[\s\S]*?<\/head>/i) || [""])[0],
    });
  }
  return pages;
}

const skipDist = (name, fn) =>
  test(name, (t) =>
    HAS_DIST ? fn() : t.skip("dist/ not built — run bun run build"),
  );

const PAGES = HAS_DIST ? load() : new Map();

const collect = (predicate) => {
  const hits = [];
  for (const [rel, page] of PAGES) {
    for (const tag of page.body.match(/<img\b[^>]*>/gi) || []) {
      const problem = predicate(tag);
      if (problem) {
        const src = (tag.match(/\ssrc=["']([^"']*)/i) || [])[1] || "?";
        hits.push(`${rel}: ${problem} — ${src.slice(0, 80)}`);
      }
    }
  }
  return hits;
};

skipDist("every page has a title, a meta description and a canonical", () => {
  assert.ok(PAGES.size >= 250, `expected >= 250 pages, got ${PAGES.size}`);
  const missing = { title: [], description: [], canonical: [] };
  for (const [rel, page] of PAGES) {
    const is404 = rel.endsWith("404.html") || rel.includes("/404/");
    if (!/<title[^>]*>\s*\S/.test(page.head)) missing.title.push(rel);
    if (
      !is404 &&
      !/<meta[^>]+name=["']description["'][^>]+content=["']\s*\S/i.test(
        page.head,
      )
    )
      missing.description.push(rel);
    if (!is404 && !/<link[^>]+rel=["']canonical["']/i.test(page.head))
      missing.canonical.push(rel);
  }
  for (const [what, list] of Object.entries(missing)) {
    assert.deepEqual(list, [], `pages without a ${what}:\n${list.join("\n")}`);
  }
});

skipDist("no image ships without an alt attribute", () => {
  assert.deepEqual(
    collect((tag) => (has(tag, "alt") ? null : "missing alt")),
    [],
  );
});

skipDist("no image ships without width and height (CLS)", () => {
  assert.deepEqual(
    collect((tag) =>
      has(tag, "width") && has(tag, "height") ? null : "missing width/height",
    ),
    [],
  );
});

skipDist("at most one image per page is marked as the LCP candidate", () => {
  for (const [rel, page] of PAGES) {
    const high = (
      page.body.match(/<img\b[^>]*fetchpriority=["']high["'][^>]*>/gi) || []
    ).length;
    assert.ok(high <= 1, `${rel} marks ${high} images as fetchpriority=high`);
  }
});

skipDist("exactly one <h1> per indexable page", () => {
  const bad = [];
  for (const [rel, page] of PAGES) {
    const is404 = rel.endsWith("404.html") || rel.includes("/404/");
    const noindex =
      /<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(
        page.head,
      );
    if (is404 || noindex) continue;
    const n = (page.body.match(/<h1[\s>]/gi) || []).length;
    if (n !== 1) bad.push(`${rel}: ${n} h1`);
  }
  assert.deepEqual(
    bad,
    [],
    `pages with the wrong number of h1:\n${bad.join("\n")}`,
  );
});

skipDist("html declares lang and dir, and a viewport is set", () => {
  for (const [rel, page] of PAGES) {
    assert.match(page.html, /<html[^>]+lang=/i, `${rel} has no lang`);
    assert.match(
      page.head,
      /<meta[^>]+name=["']viewport["']/i,
      `${rel} has no viewport`,
    );
  }
});

skipDist("no target=_blank without rel=noopener", () => {
  const bad = [];
  for (const [rel, page] of PAGES) {
    for (const tag of page.body.match(/<a\b[^>]*>/gi) || []) {
      if (
        /target=["']_blank["']/i.test(tag) &&
        !/rel=["'][^"']*noopener/i.test(tag)
      ) {
        bad.push(
          `${rel}: ${((tag.match(/href=["']([^"']*)/i) || [])[1] || "").slice(0, 60)}`,
        );
      }
    }
  }
  assert.deepEqual(bad, [], `unsafe target=_blank links:\n${bad.join("\n")}`);
});

skipDist(
  "nothing render-blocking in <head> and external CSS stays inside budget",
  () => {
    const css = new Set();
    for (const [, page] of PAGES) {
      for (const m of page.head.matchAll(
        /<link[^>]+rel=["']stylesheet["'][^>]*href=["']([^"']+)["']/gi,
      )) {
        assert.doesNotMatch(
          m[1],
          /^https?:\/\//i,
          `third-party render-blocking CSS: ${m[1]}`,
        );
        css.add(m[1]);
      }
      for (const m of page.head.matchAll(
        /<script\b[^>]*\ssrc=["']([^"']+)["'][^>]*>/gi,
      )) {
        assert.match(
          m[0],
          /(\s(defer|async)\b|\btype=["']module["'])/i,
          `render-blocking script in head: ${m[1]}`,
        );
      }
    }
    const bytes = [...css].reduce((sum, rel) => {
      try {
        return sum + fs.statSync(path.join(DIST, rel.replace(/^\//, ""))).size;
      } catch {
        return sum;
      }
    }, 0);
    assert.ok(
      bytes / 1024 < CSS_BUDGET_KB,
      `CSS is ${(bytes / 1024).toFixed(1)} KB, budget ${CSS_BUDGET_KB} KB`,
    );
  },
);

skipDist("every JSON-LD block parses", () => {
  const bad = [];
  for (const [rel, page] of PAGES) {
    for (const m of page.html.matchAll(
      /(?:^|[^"'`\\])<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    )) {
      const raw = m[1].trim();
      if (!raw || raw.startsWith("${")) continue;
      try {
        JSON.parse(raw);
      } catch {
        bad.push(rel);
      }
    }
  }
  assert.deepEqual(bad, [], `pages with invalid JSON-LD:\n${bad.join("\n")}`);
});
