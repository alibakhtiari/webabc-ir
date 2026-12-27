import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = process.cwd();
const lastmodFile = path.join(root, "src/generated/sitemap-lastmod.json");

let current = {};
if (fs.existsSync(lastmodFile)) {
  try {
    current = JSON.parse(fs.readFileSync(lastmodFile, "utf8"));
  } catch {
    current = {};
  }
}

// Look up latest authored date from git commit history for given repo-relative paths
function getGitDate(filePaths, fallbackDate) {
  try {
    const validPaths = (
      Array.isArray(filePaths) ? filePaths : [filePaths]
    ).filter((p) => fs.existsSync(path.join(root, p)));
    if (validPaths.length === 0) return fallbackDate;
    const cmd = `git log -1 --format="%cs" -- ${validPaths.map((p) => `"${p}"`).join(" ")}`;
    const stdout = execSync(cmd, {
      encoding: "utf8",
      stdio: ["pipe", "pipe", "ignore"],
    }).trim();
    if (stdout && /^\d{4}-\d{2}-\d{2}$/.test(stdout)) {
      return stdout;
    }
  } catch {
    // Fall back when git history is unavailable
  }
  return fallbackDate;
}

// Extract explicit editorial dateModified declared inside an Astro/TS template
function extractExplicitDateModified(relFilePath) {
  try {
    const fullPath = path.join(root, relFilePath);
    if (!fs.existsSync(fullPath)) return null;
    const content = fs.readFileSync(fullPath, "utf8");
    const match = content.match(
      /dateModified\s*[:=]\s*['"]([0-9]{4}-[0-9]{2}-[0-9]{2})['"]/,
    );
    if (match) return match[1];
  } catch {
    // Ignore read errors
  }
  return null;
}

// Extract MDX frontmatter updatedDate -> date (returns null when neither exists)
function extractFrontmatterDate(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    const fm = content.split(/^---\s*$/m, 3)[1] || "";
    const matchUpdated = fm.match(
      /^updatedDate:\s*['"]?([0-9]{4}-[0-9]{2}-[0-9]{2})/m,
    );
    if (matchUpdated) return matchUpdated[1];
    const matchDate = fm.match(/^date:\s*['"]?([0-9]{4}-[0-9]{2}-[0-9]{2})/m);
    if (matchDate) return matchDate[1];
  } catch {
    // Ignore read errors
  }
  return null;
}

const fallback = current._fallback || "2025-01-01T00:00:00.000Z";
const updated = {
  _generated: new Date().toISOString(),
  _fallback: fallback,
};

const langs = ["en", "fa", "ar"];
const maxBlogDateByLang = {
  en: "2026-08-08",
  fa: "2026-08-08",
  ar: "2026-08-08",
};

// 1. Blog posts first so /[lang]/blog/ hub lastmod matches the latest article in each locale
const blogEntries = {};
langs.forEach((lang) => {
  const dir = path.join(root, `src/content/blog/${lang}`);
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).sort()) {
    if (!f.endsWith(".mdx")) continue;
    const slug = f.replace(/\.mdx$/, "");
    const relPath = `src/content/blog/${lang}/${f}`;
    const date =
      extractFrontmatterDate(path.join(root, relPath)) ||
      getGitDate(relPath, "2026-08-07");
    blogEntries[`${lang}/blog/${slug}/`] = date;
    if (date > maxBlogDateByLang[lang]) {
      maxBlogDateByLang[lang] = date;
    }
  }
});

// 2. Base static & hub pages (keep original key order at top of JSON)
const staticPageSources = [
  ["", "src/pages/[lang]/index.astro"],
  ["about/", "src/pages/[lang]/about.astro"],
  ["about/ali-bakhtiari/", "src/pages/[lang]/about/ali-bakhtiari.astro"],
  ["contact/", "src/pages/[lang]/contact.astro"],
  ["consultation/", "src/pages/[lang]/consultation.astro"],
  ["industrial-web-design/", "src/pages/[lang]/industrial-web-design.astro"],
  ["export-web-design/", "src/pages/[lang]/export-web-design.astro"],
  ["enterprise-automation/", "src/pages/[lang]/enterprise-automation.astro"],
  ["faq/", "src/pages/[lang]/faq.astro"],
  ["privacy/", "src/pages/[lang]/privacy.astro"],
  ["blog/", null],
  ["portfolio/", "src/pages/[lang]/portfolio/index.astro"],
  ["services/", "src/pages/[lang]/services/index.astro"],
  ["service-areas/", "src/pages/[lang]/service-areas/index.astro"],
  ["tools/", "src/pages/[lang]/tools/index.astro"],
];

langs.forEach((lang) => {
  staticPageSources.forEach(([sp, srcTemplate]) => {
    const key = `${lang}/${sp}`;
    if (sp === "blog/") {
      updated[key] = maxBlogDateByLang[lang];
      return;
    }
    const explicit = extractExplicitDateModified(srcTemplate);
    updated[key] =
      explicit || getGitDate(srcTemplate, current[key] || "2026-08-07");
  });
});

// Append resolved blog entries
for (const [k, v] of Object.entries(blogEntries)) {
  updated[k] = v;
}

// 3. Portfolio case studies (frontmatter updatedDate/date -> per-file git authorship date)
langs.forEach((lang) => {
  const dir = path.join(root, `src/content/portfolio/${lang}`);
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).sort()) {
    if (!f.endsWith(".mdx")) continue;
    const slug = f.replace(/\.mdx$/, "");
    const relLocale = `src/content/portfolio/${lang}/${f}`;
    const relEn = `src/content/portfolio/en/${f}`;
    const date =
      extractFrontmatterDate(path.join(root, relLocale)) ||
      getGitDate([relLocale, relEn], "2026-09-14");
    updated[`${lang}/portfolio/${slug}/`] = date;
  }
});

// 4. Services (sync with serviceSchema.ts explicit dateModified)
const services = [
  "seo",
  "local-seo",
  "web-development",
  "wordpress-development",
  "web-design",
  "content-creation",
  "link-building",
  "speed-optimization",
  "ui-ux-audit",
  "website-maintenance",
  "ecommerce",
];
const serviceDate =
  extractExplicitDateModified("src/utils/serviceSchema.ts") ||
  getGitDate(
    [
      "src/pages/[lang]/services/[slug].astro",
      "src/utils/serviceSchema.ts",
      "src/config/services.ts",
    ],
    "2026-08-18",
  );
langs.forEach((lang) => {
  services.forEach((s) => {
    updated[`${lang}/services/${s}/`] = serviceDate;
  });
});

// 5. Service areas (preserve frozen qazvin clock; sync non-frozen cities with explicit dateModified)
const areas = ["dubai", "riyadh", "abu-dhabi", "muscat", "tehran", "qazvin"];
const nonFrozenAreaDate =
  extractExplicitDateModified("src/pages/[lang]/service-areas/[slug].astro") ||
  getGitDate(["src/pages/[lang]/service-areas/[slug].astro"], "2026-08-18");
langs.forEach((lang) => {
  areas.forEach((a) => {
    const key = `${lang}/service-areas/${a}/`;
    if (a === "qazvin") {
      updated[key] = current[key] || "2026-11-29";
    } else {
      updated[key] = nonFrozenAreaDate;
    }
  });
});

// 6. Tools (preserve frozen faq-generator & cost-calculator clocks; sync non-frozen tools with ToolLayout)
const FROZEN_TOOLS = new Set(["faq-generator", "cost-calculator"]);
const toolLayoutDate = extractExplicitDateModified(
  "src/layouts/ToolLayout.astro",
);
const toolsDir = path.join(root, "src/pages/[lang]/tools");
if (fs.existsSync(toolsDir)) {
  for (const f of fs.readdirSync(toolsDir).sort()) {
    if (!f.endsWith(".astro") || f === "index.astro") continue;
    const toolSlug = f.replace(/\.astro$/, "");
    const isFrozen = FROZEN_TOOLS.has(toolSlug);
    const toolGitDate = getGitDate(
      isFrozen
        ? [`src/pages/[lang]/tools/${f}`]
        : [
            `src/pages/[lang]/tools/${f}`,
            "src/layouts/ToolLayout.astro",
            "src/config/tools.ts",
          ],
      "2026-08-07",
    );
    const resolvedToolDate = isFrozen
      ? toolGitDate
      : toolLayoutDate || toolGitDate;
    langs.forEach((lang) => {
      const key = `${lang}/tools/${toolSlug}/`;
      updated[key] = isFrozen
        ? current[key] || resolvedToolDate
        : resolvedToolDate;
    });
  }
}

fs.writeFileSync(lastmodFile, JSON.stringify(updated, null, 2) + "\n");
console.log(
  `Generated sitemap-lastmod.json with ${Object.keys(updated).length} entries.`,
);
