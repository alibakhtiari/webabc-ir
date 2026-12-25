# Blog release queue

## Pending production

[SEO for Interior Designers in Muscat](../../src/content/blog/en/seo-for-interior-designers-muscat.mdx) is in the local collection in all three languages. The live feed and sitemap checked December 25 still lack this article. Verify all locales and the [worksheet](../../public/downloads/muscat-studio-seo-review.csv) after deployment. Use the actual first publication date if the release moves.

## Unscheduled drafts

| Article | Remaining check |
|---|---|
| [Redesign migration checklist](website-redesign-seo-migration-checklist/en.mdx) | Verify the redirect worksheet and language links at release. |
| [AI search visibility](ai-search-visibility-measurement/en.mdx) | Verify available Search Console metrics and reproduce the prompt sample. |
| [WhatsApp leads](whatsapp-lead-tracking-ga4/en.mdx) | Test delivery and confirm analytics excludes personal data. |
| [WebMCP](webmcp-agent-ready-websites-guide/en.mdx) | Check the live AI catalog and confirm browser support before release. |

## Proposed calendar

The Muscat guide takes the December 25 slot. Requeue the Markdown guide separately. Dates below are targets in Tehran time.

| Target Slot | Staged Draft (`en`/`fa`/`ar`) | Primary Intent | Required Internal Links |
|---|---|---|---|
| Hold | [google-december-2026-core-update-recovery](google-december-2026-core-update-recovery/en.mdx) | Verify the claimed update dates against primary sources before release | `/services/seo/`, `/blog/technical-seo-audit-guide-2026/`, `/blog/seo-checklist-2026/`, `/tools/headline-analyzer/`, `/consultation/` |
| Requeue | [llms-txt-v2-markdown-negotiation-guide](llms-txt-v2-markdown-negotiation-guide/en.mdx) | Verify the proposed version label before covering `llms.txt`, `.md` mirrors, `X-Robots-Tag: noindex`, and canonical `Link` headers | `/services/web-development/`, `/enterprise-automation/`, `/tools/robots-generator/`, `/tools/json-formatter/`, `/blog/ai-search-optimization-guide-2026/` |
| Dec 29 | [chatgpt-business-hub-local-ai-seo-mena](chatgpt-business-hub-local-ai-seo-mena/en.mdx) | Local entity visibility across ChatGPT Business Hub, GBP, Apple Maps, and Neshan/Balad | `/services/local-seo/`, `/service-areas/`, `/service-areas/dubai/`, `/service-areas/riyadh/`, `/service-areas/tehran/`, `/blog/local-seo-middle-east/` |
| Jan 1 | [astro-vs-nextjs-wordpress-performance-2027](astro-vs-nextjs-wordpress-performance-2027/en.mdx) | Static-first Astro 7 (Vite 8 + Rolldown) vs Next.js vs WordPress architecture and Core Web Vitals | `/services/web-development/`, `/services/wordpress-development/`, `/services/speed-optimization/`, `/blog/wordpress-vs-custom-development-guide-2026/`, `/tools/cost-calculator/` |
| Jan 5 | [ai-commerce-product-feeds-mena-2027](ai-commerce-product-feeds-mena-2027/en.mdx) | Structured `Product` JSON-LD, Merchant Center feeds, and GCC/Iran checkout speed for AI shopping | `/services/ecommerce/`, `/services/seo/`, `/blog/ecommerce-web-design-guide-2026/`, `/tools/schema-generator/`, `/service-areas/dubai/` |
| Jan 8 | [ads-in-ai-mode-organic-ctr-strategy](ads-in-ai-mode-organic-ctr-strategy/en.mdx) | Protecting non-branded organic CTR and conversion funnels as ads expand in Google AI Mode | `/services/seo/`, `/services/ui-ux-audit/`, `/blog/seo-title-optimization-guide-2026/`, `/blog/digital-marketing-roi-guide-2026/`, `/tools/headline-analyzer/` |
| Jan 12 | [industrial-b2b-export-rfq-website-architecture](industrial-b2b-export-rfq-website-architecture/en.mdx) | Multilingual RFQ portals, HTML + PDF datasheet indexing, and GCC/export SEO for manufacturers | `/industrial-web-design/`, `/export-web-design/`, `/service-areas/qazvin/`, `/portfolio/samake-alpha/`, `/portfolio/tehran-enamel/`, `/consultation/` |
| Jan 15 | [arabic-seo-gcc-bilingual-guide-2027](arabic-seo-gcc-bilingual-guide-2027/en.mdx) | Arabic orthographic SEO, GCC `hreflang` granularity (`ar` vs `ar-AE`/`ar-SA`/`ar-OM`), logical RTL CSS, and mobile conversion; cover (`arabic-seo-gcc-bilingual-guide-2027.{webp,avif}`) generated 2026-12-16 | `/services/seo/`, `/services/local-seo/`, `/export-web-design/`, `/service-areas/dubai/`, `/service-areas/riyadh/`, `/service-areas/muscat/`, `/consultation/` |

## Release checks

Publish one topic at a time across English, Persian and Arabic. Use the actual publication day for both initial dates. Copy the covers and downloads, update the localized machine-readable indexes, run both blog checks and the full build, then verify live canonicals, language links, sitemap, schema and downloads. Record the deployment in the [audit ledger](../audit/ACTION-PLAN.md).
