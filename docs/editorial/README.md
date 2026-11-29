# Blog release queue

The live [English RSS feed](https://webabc.ir/en/rss.xml) lists November 17, 2026 as the most recent publication. A Tuesday and Friday cadence leaves three missed slots through November 29. The catch-up articles below use the [November Search Console export](../audit/GSC-DATA-2026-11-29.json) to select topics. Missed slots record the editorial gap. Publish dates reflect when each article actually goes live.

| Missed slot | Proposed release | Catch-up article | Search Console signal, Nov 1–28 |
|---|---|---|---|
| Nov 20 | Dec 1 | [WordPress Website Quote Brief and Checklist](wordpress-website-quote-brief/en.mdx) | The exact Persian WordPress cost query had 108 impressions and 1 click on the calculator at position 16.3. The brief helps buyers turn an estimate into comparable written proposals. |
| Nov 24 | Dec 4 | [Why Google Rewrites Your Title Tag](why-google-rewrites-title-tags/en.mdx) | `seo check page title` had 148 impressions on the EN headline analyzer. The article covers troubleshooting after publication. The tool remains the destination for checking and previewing. |
| Nov 27 | Nov 29 release candidate | [Monthly SEO Report Template for Service Businesses](../../src/content/blog/en/monthly-seo-report-template.mdx) | `seo report 2026` had 49 impressions on EN SEO Best Practices. The template includes a reusable worksheet and a worked WebABC report. |

| Next Tuesday/Friday slot | Article | Release condition |
|---|---|---|
| Dec 8 | [Website Redesign SEO Migration Checklist](website-redesign-seo-migration-checklist/en.mdx) | Local draft and worksheet checks passed. Verify the public download and all three pages at release. |
| Dec 11 | [How to Measure AI Search Visibility](ai-search-visibility-measurement/en.mdx) | Verified Google’s report dimensions and search types on Nov 29. Verify the prompt sample before release. [Google Search Console Help](https://support.google.com/webmasters/answer/16984139). |
| Dec 15 | [Track WhatsApp Leads With GA4 and a Lead Log](whatsapp-lead-tracking-ga4/en.mdx) | Confirm the website-to-inbox measurement flow and absence of personal data in analytics. |

Release slots use Tehran dates. Publish English, Persian and Arabic together. The reporting post builds locally and returned 404 on production on November 29. Later drafts stay here until their release. Set `date` and the initial `updatedDate` to the actual first publication day if a release moves.

On each release day, move all three MDX files to the matching locale directories under `src/content/blog/` with the same slug. Move the cover and any downloads into their expected public paths, update the three entries in the machine-readable blog index, and verify canonical, hreflang, sitemap and visible schema output. Run both manual blog checks and the full build. Record the actual deployment date in the audit log.
