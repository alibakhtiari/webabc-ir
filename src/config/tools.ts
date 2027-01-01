export interface RelatedTool {
  key: string;
  route: string;
}

export interface ToolConfig {
  category: string;
  related: RelatedTool[];
  serviceSlug: string;
  description?: string;
}

export const toolConfigMap: Record<string, ToolConfig> = {
  "ai-bot-robots-tester": {
    category: "DeveloperApplication",
    description:
      "Simulate RFC 9309 robots.txt allow and disallow rules across Googlebot, OAI-SearchBot, GPTBot, PerplexityBot, and Claude-SearchBot.",
    related: [
      { key: "llmsTxtGenerator", route: "llms-txt-generator" },
      { key: "schemaGenerator", route: "schema-generator" },
      { key: "hreflangGenerator", route: "hreflang-generator" },
    ],
    serviceSlug: "seo",
  },
  "arabic-persian-seo-normalizer": {
    category: "BusinessApplication",
    description:
      "Normalize Arabic and Persian SEO orthography (ي/ی, ك/ک, ZWNJ, diacritics, digits) and generate clean native RTL or ASCII URL slugs.",
    related: [
      { key: "hreflangGenerator", route: "hreflang-generator" },
      { key: "metaGenerator", route: "meta-generator" },
      { key: "readabilityChecker", route: "readability-checker" },
    ],
    serviceSlug: "seo",
  },
  "cost-calculator": {
    category: "BusinessApplication",
    related: [
      { key: "speedRoiCalculator", route: "speed-roi-calculator" },
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "readabilityChecker", route: "readability-checker" },
    ],
    serviceSlug: "web-development",
  },
  "faq-generator": {
    category: "DeveloperApplication",
    related: [
      { key: "schemaGenerator", route: "schema-generator" },
      { key: "llmsTxtGenerator", route: "llms-txt-generator" },
      { key: "headlineAnalyzer", route: "headline-analyzer" },
    ],
    serviceSlug: "content-creation",
  },
  // Headline Analyzer & SERP Preview Simulator: Unifies CTR headline scoring with pixel-accurate desktop and mobile Google SERP preview
  "headline-analyzer": {
    category: "BusinessApplication",
    description:
      "Unifies CTR headline scoring with pixel-accurate desktop and mobile Google SERP preview simulation.",
    related: [
      { key: "metaGenerator", route: "meta-generator" },
      { key: "readabilityChecker", route: "readability-checker" },
      { key: "tools.keywordDensity", route: "keyword-density-analyzer" },
    ],
    serviceSlug: "content-creation",
  },
  "hreflang-generator": {
    category: "DeveloperApplication",
    description:
      "Generate and validate reciprocal HTML and XML sitemap hreflang tags for multilingual LTR/RTL websites with x-default checks.",
    related: [
      { key: "llmsTxtGenerator", route: "llms-txt-generator" },
      { key: "schemaGenerator", route: "schema-generator" },
      { key: "metaGenerator", route: "meta-generator" },
    ],
    serviceSlug: "seo",
  },
  "keyword-density-analyzer": {
    category: "BusinessApplication",
    related: [
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "readabilityChecker", route: "readability-checker" },
      { key: "faqGenerator", route: "faq-generator" },
    ],
    serviceSlug: "content-creation",
  },
  "llms-txt-generator": {
    category: "DeveloperApplication",
    description:
      "Build spec-compliant llms.txt files and AI-crawler robots.txt directives for ChatGPT, Perplexity, Claude, and Google AI Search.",
    related: [
      { key: "schemaGenerator", route: "schema-generator" },
      { key: "hreflangGenerator", route: "hreflang-generator" },
      { key: "faqGenerator", route: "faq-generator" },
    ],
    serviceSlug: "seo",
  },
  "meta-generator": {
    category: "DeveloperApplication",
    related: [
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "hreflangGenerator", route: "hreflang-generator" },
      { key: "schemaGenerator", route: "schema-generator" },
    ],
    serviceSlug: "seo",
  },
  "privacy-policy-generator": {
    category: "BusinessApplication",
    related: [
      { key: "costCalculator", route: "cost-calculator" },
      { key: "metaGenerator", route: "meta-generator" },
      { key: "schemaGenerator", route: "schema-generator" },
    ],
    serviceSlug: "web-development",
  },
  "readability-checker": {
    category: "BusinessApplication",
    related: [
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "tools.keywordDensity", route: "keyword-density-analyzer" },
      { key: "faqGenerator", route: "faq-generator" },
    ],
    serviceSlug: "content-creation",
  },
  "schema-generator": {
    category: "DeveloperApplication",
    related: [
      { key: "llmsTxtGenerator", route: "llms-txt-generator" },
      { key: "metaGenerator", route: "meta-generator" },
      { key: "faqGenerator", route: "faq-generator" },
    ],
    serviceSlug: "seo",
  },
  "social-media-preview": {
    category: "BusinessApplication",
    related: [
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "metaGenerator", route: "meta-generator" },
      { key: "utmBuilder", route: "utm-builder" },
    ],
    serviceSlug: "content-creation",
  },
  "speed-roi-calculator": {
    category: "BusinessApplication",
    description:
      "Estimate monthly and annual revenue lost to slow mobile LCP and calculate Core Web Vitals optimization payback.",
    related: [
      { key: "costCalculator", route: "cost-calculator" },
      { key: "llmsTxtGenerator", route: "llms-txt-generator" },
      { key: "headlineAnalyzer", route: "headline-analyzer" },
    ],
    serviceSlug: "speed-optimization",
  },
  "utm-builder": {
    category: "BusinessApplication",
    related: [
      { key: "socialPreview", route: "social-media-preview" },
      { key: "metaGenerator", route: "meta-generator" },
      { key: "headlineAnalyzer", route: "headline-analyzer" },
    ],
    serviceSlug: "seo",
  },
};
