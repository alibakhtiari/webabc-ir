# WebABC search baseline and decisions

November 29, 2026 · Baseline snapshot · Google Search Console domain property `sc-domain:webabc.ir` · Web search

[Interactive dashboard](GSC-DASHBOARD-2026-11-29.html) · [Search Console data and live checks](GSC-DATA-2026-11-29.json) · [Open work and ledger](ACTION-PLAN.md#2-open-work) · [Editorial queue](../editorial/README.md)

## 1. Search Console baseline

| Property metric | Oct 4–31 | Nov 1–28 | Change |
|---|---:|---:|---:|
| Clicks | 40 | 40 | 0 |
| Impressions | 3,818 | 5,242 | +37.3% |
| CTR | 1.05% | 0.76% | −0.28 percentage points |
| Average position | 27.44 | 20.66 | 6.78 positions better |

Dates are inclusive in Search Console’s Pacific reporting calendar. CTR change uses unrounded rates. November 28 was the latest day returned. The connector does not expose data state, so the most recent rows may revise. Dropping November 27–28 and comparing equal windows (Oct 2–29 vs Oct 30–Nov 26) gives 41 → 40 clicks, 3,731 → 5,449 impressions, and 1.10% → 0.73% CTR. The direction holds.

- **Growth is concentrated.** English [SEO Best Practices](https://webabc.ir/en/blog/seo-best-practices/) went from 812 to 2,175 impressions and from 2 to 5 clicks. Its 1,363 additional page impressions are equivalent to 96% of the net property increase of 1,424. Page and property impression counts use different aggregation. The site's exact `webabc` query recorded 21 of 40 clicks across all landing pages.
- **Commercial demand is clearest on the Persian calculator.** The exact WordPress cost-calculator query `محاسبه آنلاین هزینه طراحی سایت وردپرس` went from 0 clicks / 48 impressions / position 87.7 to 1 / 108 / 16.3 on the calculator. The Qazvin query `طراحی سایت در قزوین` stayed near position 60 with 0 clicks on 90 impressions in November. Give the calculator a clear path to a quote and give Qazvin local project evidence.
- **Page-level position can hide query fit.** The English keyword-density script and web-development guide earned 187 and 150 impressions at positions 7.3 and 5.5, with zero clicks each. Inspect query, market and result format before choosing a title test. The Soheil case study earned 389 impressions and 1 click. Its exact client-brand query generated 213 impressions at position 7.4 with zero clicks. Keep the case study clearly identified as agency work and use it as evidence on commercial pages.
- **Locale and device.** Returned page rows attributed 27 clicks / 3,905 impressions to English paths, 13 / 1,531 to Persian, and 1 / 213 to Arabic. These are page-level subtotals. Property-level desktop recorded 21 clicks / 3,972 impressions and mobile 19 / 1,248. Check the calculator and forms on mobile before changing copy. Exact competitor query `seo title checker for blog by webnewstips com` had no returned query row in this window. Historical competitor exclusions apply only to query CTR.

## 2. Existing tests and decisions

| Audit item | Latest read | Decision |
|---|---|---|
| WordPress cost calculator | Exact query reached 16.3 on 108 impressions, meeting the ≤20 threshold. | Keep query ownership with the tool. Test the quote handoff after measuring events. |
| Qazvin, Tehran and EN web design | Qazvin page 58.2 → 58.8. Tehran FA 79.4 → 65.2, still under a 20-place improvement. EN web design 29.0 → 52.2 in the adjacent windows. It is 35.7 places ahead of the older 87.9 checkpoint, with no clicks in either adjacent window. | Start with Qazvin. Map `web design dubai` (52 impressions at 54.9 on the generic EN service) against the Dubai page before editing broad service metadata. |
| Headline analyzer / Moz | EN tool 1 click / 281 impressions, about 10 impressions/day. `title tag tester` and `title tag preview` had 13 and 12 impressions at 14.8 and 12.3. The Moz alternatives post had 6 EN impressions over 70 days. | Prior test’s >100 impressions/day threshold was unmet. Check ownership across the tool and support articles. Legacy title-checker URL already redirects directly to the tool. |
| UTM builder | Exact `url builder` fell from 319 to 194 impressions, with zero clicks and position 31.1 → 39.7. | Below the existing 200-impression trigger. Keep tool and guide ownership. Read the refresh after its full observation window. |
| Persian speed pricing | Exact phrase had 23 impressions / position 19.5 on the guide and 11 / 46.1 on the service, both zero clicks. | Keep pricing explanation with the guide and implementation intent with the service. Re-read after the refresh clock. |
| Brand and pricing | AR `ويب سي` 96 impressions, zero clicks, position 4.9. No exact `remido` or SEO pricing guide page/query evidence returned in the focused cuts. | Check Arabic brand identity in results before changing the homepage. Treat low-volume clocks as inconclusive. Inspect pricing guide coverage and hold expansion of generic pricing posts. |
| November schema and hreflang guides | EN pages return live indexable HTML. No page rows returned across their three locales in the 70-day pull. | Inspect coverage and allow the deployment a full 28 days before judging demand. |

The November 7 refresh entries call for 28 full days after **actual live deployment**, plus reporting lag. Confirm deployment before setting the read date. If the changes went live November 7, read around December 8. For the November release, start with the November 18 remote commit and verify its deployment time. If live November 18, review the November 19–December 16 window around December 19. Local `main` was three commits ahead of `origin/main`, so the November 24 local changes need independent deployment verification before opening measurement clocks.

## 3. Technical and AI search evidence

**Technical baseline.** Live spot checks returned a root 302, sitemap and catalog 200s, a direct 301 from the legacy title-checker route, and `Vary: Accept` plus canonical/noindex behavior on the Qazvin Markdown sibling. The Qazvin HTML had explicit en/fa/ar alternates and an en x-default. The live sitemap lists 336 URLs and includes all 14 sampled addresses, including the four tracked blog slugs in all three locales. Current Search Console sitemap status and Google-selected canonicals for WebABC remain unverified. Connector sitemap request returned a different configured property and URL Inspection lacked access. Use Search Console URL Inspection and sitemap reporting for indexing evidence. Use Lighthouse mobile lab runs for sampled templates, labelled as lab. The Indexing API is reserved for job postings and livestream pages. [Live sitemap](https://webabc.ir/sitemap-0.xml) · [Google indexing guidance](https://developers.google.com/search/apis/indexing-api/v3/quickstart).

**AI search.** Build on the existing answer blocks, schema, crawl rules and machine-readable site exports. Prioritize useful visible text and verifiable first-party examples. Read Google’s AI impressions report alongside overall Web search. [Google’s AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Search Generative AI reporting](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports).

## 4. Review and decision cadence

- **Weekly:** property Web clicks and impressions, exact brand query, commercial page-query pairs, mobile journey health, and verified lead counts per landing page. Keep unclassified and hidden queries outside named segment totals. Google may omit query rows. [Search Analytics API reference](https://developers.google.com/webmaster-tools/v1/searchanalytics/query).
- **Per change:** record live date, commit, affected locales, baseline, test owner and first eligible read in the existing ledger. Use matched 28-day windows plus reporting lag, or preserve the existing eight-week Qazvin review. Check demand and index coverage when impressions remain sparse.
- **February 26 review:** use **50 Web clicks per 28 days** as a directional planning target against 40. Review whether non-brand clicks and qualified inquiries improved before expanding cadence. Establish the lead baseline in December and the AI baseline before assigning growth targets.
