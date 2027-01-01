import fs from "node:fs";
import path from "node:path";
import { toolConfigMap } from "../src/config/tools.ts";

const root = process.cwd();
const ORIGIN = "https://webabc.ir";
const LOCALES = ["en", "fa", "ar"];
const ENTERPRISE_SLUGS = [
  "enterprise-automation",
  "export-web-design",
  "industrial-web-design",
  "consultation",
];

const dataPath = path.join(root, "scripts/llms-index.data.json");
const rawData = JSON.parse(fs.readFileSync(dataPath, "utf8"));

// 1. Validate toolConfigMap
const expectedTools = Object.keys(toolConfigMap);
const toolCount = expectedTools.length;
if (toolCount < 1) {
  throw new Error(`Expected at least 1 tool in toolConfigMap, found ${toolCount}`);
}

// 2. Extract tools, core services, and enterprise B2B routes across locales
const catalogTools = {};
const catalogServices = {};
const catalogEnterprise = {};

for (const lang of LOCALES) {
  const rawLocaleTools = rawData.tools?.[lang] || [];
  const rawLocaleServices = rawData.services?.[lang] || [];
  const rawLocaleCompany = rawData.company?.[lang] || [];

  // Filter out the overview page (/${lang}/tools/) to extract the 11 interactive tools
  const interactiveTools = rawLocaleTools.filter((t) => {
    const cleanPath = t.u.replace(/\/+$/, "");
    return cleanPath !== `/${lang}/tools`;
  });

  if (interactiveTools.length !== toolCount) {
    throw new Error(
      `Locale ${lang}: expected ${toolCount} interactive tools, got ${interactiveTools.length}`,
    );
  }

  // Verify all 11 tools from toolConfigMap are present
  const extractedSlugs = new Set();
  catalogTools[lang] = interactiveTools.map((entry) => {
    const slug = entry.u.split("/").filter(Boolean).pop();
    if (!slug || !toolConfigMap[slug]) {
      throw new Error(
        `Locale ${lang}: unknown tool slug '${slug}' for url '${entry.u}'`,
      );
    }
    extractedSlugs.add(slug);
    const config = toolConfigMap[slug];

    return {
      id: slug,
      slug,
      title: entry.t,
      description: entry.d,
      category: config.category,
      serviceSlug: config.serviceSlug,
      url: entry.u.startsWith("http") ? entry.u : `${ORIGIN}${entry.u}`,
      canonicalUrl: entry.u.startsWith("http")
        ? entry.u
        : `${ORIGIN}${entry.u}`,
      path: entry.u,
      t: entry.t,
      u: entry.u,
      d: entry.d,
    };
  });

  for (const expectedSlug of expectedTools) {
    if (!extractedSlugs.has(expectedSlug)) {
      throw new Error(
        `Locale ${lang} missing tool from toolConfigMap: '${expectedSlug}'`,
      );
    }
  }

  // Verify 12 services
  if (rawLocaleServices.length !== 12) {
    throw new Error(
      `Locale ${lang}: expected 12 services, got ${rawLocaleServices.length}`,
    );
  }

  catalogServices[lang] = rawLocaleServices.map((entry) => {
    const parts = entry.u.split("/").filter(Boolean);
    const slug = parts.length > 2 ? parts[2] : parts[1] || "services";
    const isOverview = entry.u.replace(/\/+$/, "") === `/${lang}/services`;

    return {
      id: isOverview ? "services" : slug,
      slug: isOverview ? "services" : slug,
      title: entry.t,
      description: entry.d,
      category: isOverview ? "ServiceDirectory" : "ProfessionalService",
      url: entry.u.startsWith("http") ? entry.u : `${ORIGIN}${entry.u}`,
      canonicalUrl: entry.u.startsWith("http")
        ? entry.u
        : `${ORIGIN}${entry.u}`,
      path: entry.u,
      t: entry.t,
      u: entry.u,
      d: entry.d,
    };
  });

  // Extract 4 enterprise B2B & consultation verticals
  const enterpriseEntries = ENTERPRISE_SLUGS.map((slug) => {
    const expectedPath = `/${lang}/${slug}/`;
    const entry = rawLocaleCompany.find((c) => c.u === expectedPath);
    if (!entry) {
      throw new Error(
        `Locale ${lang}: missing enterprise entry '${expectedPath}' in company data`,
      );
    }
    return {
      id: slug,
      slug,
      title: entry.t,
      description: entry.d,
      category:
        slug === "consultation"
          ? "ConsultationService"
          : "EnterpriseB2BService",
      url: `${ORIGIN}${entry.u}`,
      canonicalUrl: `${ORIGIN}${entry.u}`,
      path: entry.u,
      t: entry.t,
      u: entry.u,
      d: entry.d,
    };
  });
  catalogEnterprise[lang] = enterpriseEntries;
}

const catalog = {
  $schema: "https://webabc.ir/schemas/ai-catalog.json",
  metadata: {
    name: "WebABC AI Discovery Catalog",
    description:
      "Agentic catalogue of WebABC interactive tools, core services, and enterprise B2B verticals for AI crawlers, agents, and LLMs.",
    version: "1.1.0",
    homepage: `${ORIGIN}/`,
    canonical: `${ORIGIN}/.well-known/ai-catalog.json`,
    updated: "2027-01-01",
    locales: LOCALES,
    toolsCount: toolCount,
    servicesCount: 12,
    enterpriseCount: 4,
  },
  tools: catalogTools,
  services: catalogServices,
  enterprise: catalogEnterprise,
};

const serialized = JSON.stringify(catalog, null, 2) + "\n";
const outPath = path.join(root, "public/ai-catalog.json");
fs.writeFileSync(outPath, serialized, "utf8");

const wellKnownDir = path.join(root, "public/.well-known");
fs.mkdirSync(wellKnownDir, { recursive: true });
const wellKnownOutPath = path.join(wellKnownDir, "ai-catalog.json");
fs.writeFileSync(wellKnownOutPath, serialized, "utf8");

// Agentic Resource Discovery (ARD) v0.91 manifest at /.well-known/ard.json
const ardManifest = {
  specVersion: "0.91",
  entries: [
    {
      identifier: "urn:air:webabc.ir:catalog:ai-catalog",
      displayName: "WebABC AI Discovery Catalog",
      type: "application/json",
      url: `${ORIGIN}/.well-known/ai-catalog.json`,
      description:
        `Structured catalog of WebABC ${toolCount} interactive browser SEO/developer tools, 12 core web engineering & technical SEO services, and 4 enterprise B2B verticals across English, Persian, and Arabic.`,
      representativeQueries: [
        "free seo tools and headline analyzer by webabc",
        "webabc custom web development and technical seo services",
        "website cost calculator and schema generator tools",
      ],
    },
    {
      identifier: "urn:air:webabc.ir:docs:llms-txt",
      displayName: "WebABC LLMs.txt Site Index",
      type: 'text/markdown; profile="urn:air:agent-skills"',
      url: `${ORIGIN}/llms.txt`,
      description:
        "Curated Markdown directory and language router for WebABC English, Persian, and Arabic services, tools, case studies, and technical guides.",
      representativeQueries: [
        "webabc documentation and service directory for llms",
        "webabc multilingual seo and astro engineering guides",
      ],
    },
    {
      identifier: "urn:air:webabc.ir:docs:llms-full-txt",
      displayName: "WebABC Full Technical Corpus (llms-full.txt)",
      type: "text/markdown",
      url: `${ORIGIN}/llms-full.txt`,
      description:
        "Complete concatenated Markdown corpus of WebABC services, verified case studies, pricing frameworks, and technical SEO/GEO engineering guides.",
      representativeQueries: [
        "webabc full corpus case studies and pricing benchmarks",
        "complete webabc technical seo and astro architecture reference",
      ],
    },
    {
      identifier: "urn:air:webabc.ir:service:industrial-web-design",
      displayName: "Industrial Web Design & B2B Manufacturing SEO",
      type: "text/html",
      url: `${ORIGIN}/en/industrial-web-design/`,
      description:
        "Custom B2B industrial web design, datasheet and SKU specification catalogs, RFQ quote workflows, and technical manufacturing SEO across Iran and GCC.",
      representativeQueries: [
        "industrial b2b manufacturer website design and rfq catalog",
        "factory and industrial seo agency tehran qazvin gcc",
      ],
    },
    {
      identifier: "urn:air:webabc.ir:service:export-web-design",
      displayName: "Export Web Design & Trilingual International SEO",
      type: "text/html",
      url: `${ORIGIN}/en/export-web-design/`,
      description:
        "Trilingual EN/FA/AR export websites with reciprocal hreflang clusters, RTL Arabic/Persian typography, and international B2B search architecture for exporters targeting Oman, UAE, and Saudi Arabia.",
      representativeQueries: [
        "multilingual export website design english arabic persian",
        "international hreflang seo for exporters to oman uae saudi",
      ],
    },
    {
      identifier: "urn:air:webabc.ir:service:enterprise-automation",
      displayName: "Enterprise Automation & CRM/ERP Integration",
      type: "text/html",
      url: `${ORIGIN}/en/enterprise-automation/`,
      description:
        "Custom API and webhook integration connecting websites and B2B portals with Sepidar, Rahkaran, Zoho, and Salesforce CRM/ERP pipelines.",
      representativeQueries: [
        "erp crm website integration sepidar rahkaran zoho salesforce",
        "b2b dealer portal and automated quote to invoice workflow",
      ],
    },
    {
      identifier: "urn:air:webabc.ir:service:consultation",
      displayName: "Direct Web Engineering & Technical SEO Consultation",
      type: "text/html",
      url: `${ORIGIN}/en/consultation/`,
      description:
        "Direct engineering scoping session with senior web architects and technical SEO leads delivering itemized architecture, timeline, and budget estimates.",
      representativeQueries: [
        "book technical seo and custom web architecture consultation",
        "website migration and core web vitals audit scoping session",
      ],
    },
  ],
};
const ardSerialized = JSON.stringify(ardManifest, null, 2) + "\n";
const ardOutPath = path.join(wellKnownDir, "ard.json");
fs.writeFileSync(ardOutPath, ardSerialized, "utf8");
console.log(
  `Generated ${outPath}, ${wellKnownOutPath}, and ${ardOutPath} (${toolCount} tools, 12 services, 4 enterprise routes across en/fa/ar)`,
);

// If dist/ directory already exists, also keep it in sync
const distPath = path.join(root, "dist/ai-catalog.json");
if (fs.existsSync(path.join(root, "dist"))) {
  fs.writeFileSync(distPath, serialized, "utf8");
  const distWellKnownDir = path.join(root, "dist/.well-known");
  fs.mkdirSync(distWellKnownDir, { recursive: true });
  fs.writeFileSync(
    path.join(distWellKnownDir, "ai-catalog.json"),
    serialized,
    "utf8",
  );
  fs.writeFileSync(
    path.join(distWellKnownDir, "ard.json"),
    ardSerialized,
    "utf8",
  );
  console.log(
    `Synced ${distPath}, ${path.join(distWellKnownDir, "ai-catalog.json")}, and ${path.join(distWellKnownDir, "ard.json")}`,
  );
}
