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
      { key: "schemaGenerator", route: "schema-generator" },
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
      { key: "paaScraper", route: "paa-scraper" },
    ],
    serviceSlug: "content-creation",
  },
  "schema-generator": {
    category: "DeveloperApplication",
    related: [
      { key: "metaGenerator", route: "meta-generator" },
      { key: "headlineAnalyzer", route: "headline-analyzer" },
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
