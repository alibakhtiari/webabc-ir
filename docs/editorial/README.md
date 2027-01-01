# Blog release queue

## Unscheduled drafts

| Article                                                                         | Remaining check                                                          |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [Redesign migration checklist](website-redesign-seo-migration-checklist/en.mdx) | Verify the redirect worksheet and language links at release.             |
| [AI search visibility](ai-search-visibility-measurement/en.mdx)                 | Verify available Search Console metrics and reproduce the prompt sample. |
| [WhatsApp leads](whatsapp-lead-tracking-ga4/en.mdx)                             | Test delivery and confirm analytics excludes personal data.              |
| [WebMCP](webmcp-agent-ready-websites-guide/en.mdx)                              | Check the live AI catalog and confirm browser support before release.    |

## Proposed calendar

Dates below are targets in Tehran time. Four previously staged drafts (`astro-vs-nextjs-wordpress-performance-2027`, `arabic-seo-gcc-bilingual-guide-2027`, `llms-txt-v2-markdown-negotiation-guide`, and `google-december-2026-core-update-recovery`) shipped live on 2027-01-01 in `v1.25.0` and `v1.26.0` (41 trilingual slugs live).

| Target Slot | Staged Draft (`en`/`fa`/`ar`)                                                                           | Primary Intent                                                                                                                                                                                                | Required Internal Links                                                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Next slot   | [chatgpt-business-hub-local-ai-seo-mena](chatgpt-business-hub-local-ai-seo-mena/en.mdx)                 | Local entity visibility across ChatGPT Business Hub, GBP, Apple Maps, and Neshan/Balad                                                                                                                        | `/services/local-seo/`, `/service-areas/`, `/service-areas/dubai/`, `/service-areas/riyadh/`, `/service-areas/tehran/`, `/blog/local-seo-middle-east/`                            |
| Jan 5       | [ai-commerce-product-feeds-mena-2027](ai-commerce-product-feeds-mena-2027/en.mdx)                       | Structured `Product` JSON-LD, Merchant Center feeds, and GCC/Iran checkout speed for AI shopping                                                                                                              | `/services/ecommerce/`, `/services/seo/`, `/blog/ecommerce-web-design-guide-2026/`, `/tools/schema-generator/`, `/service-areas/dubai/`                                           |
| Jan 8       | [ads-in-ai-mode-organic-ctr-strategy](ads-in-ai-mode-organic-ctr-strategy/en.mdx)                       | Protecting non-branded organic CTR and conversion funnels as ads expand in Google AI Mode                                                                                                                     | `/services/seo/`, `/services/ui-ux-audit/`, `/blog/seo-title-optimization-guide-2026/`, `/blog/digital-marketing-roi-guide-2026/`, `/tools/headline-analyzer/`                    |
| Jan 12      | [industrial-b2b-export-rfq-website-architecture](industrial-b2b-export-rfq-website-architecture/en.mdx) | Multilingual RFQ portals, HTML + PDF datasheet indexing, and GCC/export SEO for manufacturers                                                                                                                 | `/industrial-web-design/`, `/export-web-design/`, `/service-areas/qazvin/`, `/portfolio/samake-alpha/`, `/portfolio/tehran-enamel/`, `/consultation/`                             |

## Release checks

Publish one topic at a time across English, Persian and Arabic. Use the actual publication day for both initial dates. Copy the covers and downloads, update the localized machine-readable indexes, run both blog checks and the full build, then verify live canonicals, language links, sitemap, schema and downloads. Record the deployment in the [audit ledger](../audit/ACTION-PLAN.md).
