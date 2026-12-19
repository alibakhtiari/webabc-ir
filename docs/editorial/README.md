# Blog release queue

November 17, 2026 was the last publication before this catch-up batch. A Tuesday and Friday cadence left three missed slots through November 29. The catch-up articles use the [November Search Console export](../audit/GSC-DATA-2026-11-29.json) to select topics. Missed slots record the editorial gap. Publish dates reflect when each article goes live.

| Missed slot | Proposed release | Catch-up article | Search Console signal, Nov 1–28 |
|---|---|---|---|
| Nov 20 | Published Dec 16 | [WordPress Website Quote Brief and Checklist](wordpress-website-quote-brief/en.mdx) | Published 2026-12-16 across `en`/`fa`/`ar` with worksheet `/downloads/wordpress-website-quote-brief.csv`. Exact Persian WordPress cost query had 108 impressions and 1 click on the calculator at position 16.3. |
| Nov 24 | In source Dec 19, verify deployment | [Why Google Rewrites Your Title Tag](../../src/content/blog/en/why-google-rewrites-title-tags.mdx) | `seo check page title` had 148 impressions on the EN headline analyzer. The article covers troubleshooting after publication. The tool remains the destination for checking and previewing. |

| Next Tuesday/Friday slot | Article | Release condition |
|---|---|---|
| Dec 8 | [Website Redesign SEO Migration Checklist](website-redesign-seo-migration-checklist/en.mdx) | Local draft and worksheet checks passed. Verify the public download and all three pages at release. |
| Dec 11 | [How to Measure AI Search Visibility](ai-search-visibility-measurement/en.mdx) | Refreshed 2026-12-14 with Google Search Console's Dec 1, 2026 AI Overviews & AI Mode clicks/CTR, query groups, and impression-share reporting plus 3-layer measurement matrix. Verify the prompt sample before release. |
| Dec 15 | [Track WhatsApp Leads With GA4 and a Lead Log](whatsapp-lead-tracking-ga4/en.mdx) | Confirm the website-to-inbox measurement flow and absence of personal data in analytics. |
| Dec 18 | [WebMCP and Agent-Ready Websites: Engineering Guide](webmcp-agent-ready-websites-guide/en.mdx) | Trilingual draft staged 2026-12-14 + Nano Banana 3 cover (`webmcp-agent-ready-websites-guide.webp`/`.avif`) saved in `public/images/blog/`. Verify `/.well-known/ai-catalog.json` live at release. |

## December 19 revision

Prioritize [SEO for Interior Designers in Muscat](seo-for-interior-designers-muscat/en.mdx) for Dec 22 if the title guide has shipped separately. Keep the update-recovery draft on hold until its claimed update dates have primary sources. The [Persian](seo-for-interior-designers-muscat/fa.mdx) and [Arabic](seo-for-interior-designers-muscat/ar.mdx) editions share the same fictional example. At release use the actual date in each locale, copy the covers and worksheet from assets, allow the public CSV in .gitignore, add all three index entries and verify the download and feeds.

## Q1 2027 Staggered Editorial Roadmap (Trending Niche Topics — All 8 Trilingual Drafts & Covers Staged 2026-12-14)

All 8 trending late-2026 / 2027 topics are drafted in `en`/`fa`/`ar`, verified with `verify-blog-parity.py`, and paired with Nano Banana 3 `.webp` + `.avif` covers in `public/images/blog/`. Keep releases on the Tuesday/Friday Tehran cadence and bump `date` / `updatedDate` on release day:

| Target Slot | Staged Draft (`en`/`fa`/`ar`) | Primary Intent | Required Internal Links |
|---|---|---|---|
| Hold | [google-december-2026-core-update-recovery](google-december-2026-core-update-recovery/en.mdx) | Technical recovery & editorial proof after Google's Nov/Dec 2026 Core & Spam Updates | `/services/seo/`, `/blog/technical-seo-audit-guide-2026/`, `/blog/seo-checklist-2026/`, `/tools/headline-analyzer/`, `/consultation/` |
| Dec 25 | [llms-txt-v2-markdown-negotiation-guide](llms-txt-v2-markdown-negotiation-guide/en.mdx) | Implementing `llms.txt` v2, `.md` mirrors, `X-Robots-Tag: noindex`, and canonical `Link` headers | `/services/web-development/`, `/enterprise-automation/`, `/tools/robots-generator/`, `/tools/json-formatter/`, `/blog/ai-search-optimization-guide-2026/` |
| Dec 29 | [chatgpt-business-hub-local-ai-seo-mena](chatgpt-business-hub-local-ai-seo-mena/en.mdx) | Local entity visibility across ChatGPT Business Hub, GBP, Apple Maps, and Neshan/Balad | `/services/local-seo/`, `/service-areas/`, `/service-areas/dubai/`, `/service-areas/riyadh/`, `/service-areas/tehran/`, `/blog/local-seo-middle-east/` |
| Jan 1 | [astro-vs-nextjs-wordpress-performance-2027](astro-vs-nextjs-wordpress-performance-2027/en.mdx) | Static-first Astro 7 (Vite 8 + Rolldown) vs Next.js vs WordPress architecture and Core Web Vitals | `/services/web-development/`, `/services/wordpress-development/`, `/services/speed-optimization/`, `/blog/wordpress-vs-custom-development-guide-2026/`, `/tools/cost-calculator/` |
| Jan 5 | [ai-commerce-product-feeds-mena-2027](ai-commerce-product-feeds-mena-2027/en.mdx) | Structured `Product` JSON-LD, Merchant Center feeds, and GCC/Iran checkout speed for AI shopping | `/services/ecommerce/`, `/services/seo/`, `/blog/ecommerce-web-design-guide-2026/`, `/tools/schema-generator/`, `/service-areas/dubai/` |
| Jan 8 | [ads-in-ai-mode-organic-ctr-strategy](ads-in-ai-mode-organic-ctr-strategy/en.mdx) | Protecting non-branded organic CTR and conversion funnels as ads expand in Google AI Mode | `/services/seo/`, `/services/ui-ux-audit/`, `/blog/seo-title-optimization-guide-2026/`, `/blog/digital-marketing-roi-guide-2026/`, `/tools/headline-analyzer/` |
| Jan 12 | [industrial-b2b-export-rfq-website-architecture](industrial-b2b-export-rfq-website-architecture/en.mdx) | Multilingual RFQ portals, HTML + PDF datasheet indexing, and GCC/export SEO for manufacturers | `/industrial-web-design/`, `/export-web-design/`, `/service-areas/qazvin/`, `/portfolio/samake-alpha/`, `/portfolio/tehran-enamel/`, `/consultation/` |
| Jan 15 | [arabic-seo-gcc-bilingual-guide-2027](arabic-seo-gcc-bilingual-guide-2027/en.mdx) | Arabic orthographic SEO, GCC `hreflang` granularity (`ar` vs `ar-AE`/`ar-SA`/`ar-OM`), logical RTL CSS, and mobile conversion; cover (`arabic-seo-gcc-bilingual-guide-2027.{webp,avif}`) generated 2026-12-16 | `/services/seo/`, `/services/local-seo/`, `/export-web-design/`, `/service-areas/dubai/`, `/service-areas/riyadh/`, `/service-areas/muscat/`, `/consultation/` |

Release slots use Tehran dates. Publish English, Persian and Arabic together. The [Monthly SEO Report Template](https://webabc.ir/en/blog/monthly-seo-report-template/) filled the November 27 editorial slot and went live November 29. All three versions and the worksheet passed production checks. Future drafts stay here until release. Set `date` and the initial `updatedDate` to the actual first publication day if a release moves.

On each release day, move all three MDX files to the matching locale directories under `src/content/blog/` with the same slug. Move the cover and any downloads into their expected public paths, update the three entries in the machine-readable blog index, and verify canonical, hreflang, sitemap and visible schema output. Run both manual blog checks and the full build. Record the actual deployment date in the audit log.
