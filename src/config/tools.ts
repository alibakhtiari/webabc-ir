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
  "color-contrast-checker": {
    category: "DesignApplication",
    related: [
      { key: "readabilityChecker", route: "readability-checker" },
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "socialPreview", route: "social-media-preview" },
    ],
    serviceSlug: "ui-ux-audit",
  },
  "cost-calculator": {
    category: "BusinessApplication",
    related: [
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "tools.keywordDensity", route: "keyword-density-analyzer" },
      { key: "readabilityChecker", route: "readability-checker" },
    ],
    serviceSlug: "web-development",
  },
  "faq-generator": {
    category: "DeveloperApplication",
    related: [
      { key: "schemaGenerator", route: "schema-generator" },
      { key: "metaGenerator", route: "meta-generator" },
      { key: "tools.robotsGenerator", route: "robots-generator" },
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
  "keyword-density-analyzer": {
    category: "BusinessApplication",
    related: [
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "readabilityChecker", route: "readability-checker" },
      { key: "paaScraper", route: "paa-scraper" },
    ],
    serviceSlug: "content-creation",
  },
  "meta-generator": {
    category: "DeveloperApplication",
    related: [
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "socialPreview", route: "social-media-preview" },
      { key: "tools.robotsGenerator", route: "robots-generator" },
    ],
    serviceSlug: "seo",
  },
  "paa-scraper": {
    category: "BusinessApplication",
    related: [
      { key: "tools.keywordDensity", route: "keyword-density-analyzer" },
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "faqGenerator", route: "faq-generator" },
    ],
    serviceSlug: "content-creation",
  },
  "privacy-policy-generator": {
    category: "BusinessApplication",
    related: [
      { key: "tools.robotsGenerator", route: "robots-generator" },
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
      { key: "paaScraper", route: "paa-scraper" },
    ],
    serviceSlug: "content-creation",
  },
  "robots-generator": {
    category: "BusinessApplication",
    related: [
      { key: "metaGenerator", route: "meta-generator" },
      { key: "schemaGenerator", route: "schema-generator" },
      { key: "privacyGenerator", route: "privacy-policy-generator" },
    ],
    serviceSlug: "seo",
  },
  "schema-generator": {
    category: "DeveloperApplication",
    related: [
      { key: "metaGenerator", route: "meta-generator" },
      { key: "tools.robotsGenerator", route: "robots-generator" },
      { key: "faqGenerator", route: "faq-generator" },
    ],
    serviceSlug: "seo",
  },
  "slug-generator": {
    category: "BusinessApplication",
    related: [
      { key: "utmBuilder", route: "utm-builder" },
      { key: "headlineAnalyzer", route: "headline-analyzer" },
      { key: "metaGenerator", route: "meta-generator" },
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
  "utm-builder": {
    category: "BusinessApplication",
    related: [
      { key: "socialPreview", route: "social-media-preview" },
      { key: "slugGenerator", route: "slug-generator" },
      { key: "headlineAnalyzer", route: "headline-analyzer" },
    ],
    serviceSlug: "seo",
  },
};
