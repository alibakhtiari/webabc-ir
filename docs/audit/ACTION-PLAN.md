# Action Plan — webabc.ir

**Sequenced by dependency, not by score.** Each item states: what to do, primary evidence, and an observable **falsifiability check**.

**Rules of engagement:**
- Never edit a page under an unexpired falsifiability clock.
- Record all shipped items in the Completed ledger with exact commit hashes.
- Publish new posts only for distinct intents with a useful example or reusable asset. Stagger releases using actual publication dates.

---

## 1. Completed Ledger

Shipped, verified against code and live tests, and locked. Kept as a permanent ledger so closed items are never reopened or redone.

| # | Item | Evidence it is closed | Shipped in |
|---|---|---|---|
| 0.1 | GSC re-export diffed | `webabc.ir-Performance-on-Search-2026-09-27.xlsx` diffed against 2026-09-21 export in `CTR-BASELINE-2026-09-27.json`: 289 page rows verified with 92-day `daily_series`. | `cb84b05` |
| 1.1 | Locale-aware 404 with real body | `wrangler.toml` sets `not_found_handling = "404.html"`; `worker.ts` swaps in `/{lang}/404/` and serves `MARKDOWN_404_BODY` to agent UAs. | `dfa9a99` |
| 1.2 | `.md` duplicates noindexed | `worker.ts` static-asset branch stamps `X-Robots-Tag: noindex, follow`, `Link: <https://webabc.ir<htmlPath>>; rel="canonical"` and `Vary: Accept` for all 524 `.md` files in `dist`. Gated by §10 test (22 assertions). | `53c5823` |
| 2.1 | Per-locale `llms.txt` + `llms-full.txt` | Root router + 3 canonical indexes at `public/{en,fa,ar}/llms.txt` (93 links / 9 sections each, exact parity). Dedicated corpora at `public/{en,fa,ar}/llms-full.txt` with zero mid-word truncation. Gated by §9 test. | `7e04f2b` |
| 2.2 | Thin-content triage | All 108 posts rewritten to 1500–2400 word band; 0 posts under 900 words across all locales. | `7c8f9e9` · `049701f` · `94b05e3` |
| 2.3 C | Cluster C merged | `seo-title-optimization-guide-2026` absorbed `how-to-write-clickable-headlines` in all 3 locales (12 H2s, 2,392w); retiree 301s in redirects. | `c3bce47` |
| 2.3 A | Cluster A re-checked, not merged | Four distinct titles across locales with distinct angles; overlap rewritten. | `1e45bf9` |
| 2.3 B-G | Clusters B/D/E/F/G verified distinct | Bodies 1.9–4.6% similar with 0 shared topical H2s; distinct titles and search intents confirmed. | `65c7594` |
| 2.5 | Category → CTA mapping | All 11 categories resolve in `serviceToolDict`; speed post moved `Performance` → `Speed Optimization`; 0 posts hit fallback. | `f6ed62e` |
| 2.6 | Pricing-intent post shipped | `seo-services-pricing-guide-2026` published 2026-09-21 in en/fa/ar (2,211/2,399/2,021w, 8 H2s). Clock active to 2026-11-16. | `5206008` |
| 3.4 | `Organization.sameAs` agency handles | LinkedIn company, X, and Instagram handles wired into Organization schema. | `e4f36c4` |
| 4.1 | Root-URL sitemap exclusion | Documented geo-302 rationale at filter in `astro.config.mjs`. | `c192fe1` |
| 4.5 | Per-tool OG images (21 tools) | `public/images/og/tools/` holds 21 sharp-rendered cards (1200×630 SVG→PNG); sitemap lists 63 localized image entries with 0 fallbacks. | `1d4ce44` |
| 4.6 | Arabic fonts self-hosted | `public/fonts/ar/` holds 19 WOFF2 files behind `@font-face`; 0 Google Fonts references remain. | `2f9ecd5` |
| 4.7 | Tool count aligned at 21 | README, `llms.txt`, and tool routes aligned at 21. | `0026ff1` |
| 4.8 | Automated hreflang parity gate | `verify-hreflang-parity.mjs` gates build across 312 URLs; exits 1 on tag or URL drift. | `a17583b` |
| 4.9 | Redirect sources parity asserted | Test §11 asserts all 63 `_redirects` rules and 54 `STATIC_REDIRECTS` match with single 301 hops. | `01a851d` |
| 4.4 | Dead `/*.html` cache rule removed | Directory build format leaves no `.html` URLs; removed dead rule with 0 cache regression. | `9eedf7b` |
| 4.2 | `#webpage` resolved with WebPage node | `FAQ.astro` emits `WebPage` node with `isPartOf → /{lang}/#website`; `BlogPosting.mainEntityOfPage` points to it. Gated by §12 test. | `fefed73` |
| 4.3 | Per-language `WebSite @id` locked | Verified `@id https://webabc.ir/{lang}/#website` with per-language URL locked by §12. | `fefed73` |
| 3.5 | `ويب سي` in `/fa/` title | Homepage title includes `(ويب سي)` parenthetical (52ch) mirroring description + `alternateName`. Clock to 2026-11-10. | `7fa4d15` |
| 3.2 | Outcome metrics front-loaded | `/ar/`, `ramzarz-negaran`, `soheil-accessory`, and `seo-best-practices` descriptions rewritten with verified metrics. | `f89474a` |
| 1.4 | Competitor query exclusion documented | `ctr_exclusion` recorded in baseline JSON (0.39% with vs 0.58% without); applies to Queries sheet only. | `ebba181` |
| 2.4 | Editorial cadence closed as process | Bulk history retained (never backdated); 105 `updatedDate` bumps atomic with edits; staggered publishes enforced. | docs only |
| 3.1 | Buried pages gained depth + links | Web-design Results section + portfolio cards; Tehran location FAQs; 18 mirrored inbound links. Clock to 2026-11-24. | `5c1ed65` |
| 3.6 | Money-post proof localized | Denominations in toman/AED/USD verified; Mahsun & Qazvin proof localized. Clock to 2026-11-24. | `c4bfca5` |
| OG-1 | fa/ar OG cards batch 1 (money pages) | 74 RTL typography cards in IRANYekanXFaNum for home, tools, services, and top portfolio. | `d930956` · `e979d4b` |
| OG-2 | fa/ar OG cards batch 2 (blog + areas) | 88 RTL cards (38 blog + 6 areas × fa/ar) with verbatim English category eyebrows. | `97e5988` · `45ff4e4` |
| OG-3 | IRANYekanX font stack hardened | FONTCONFIG XDG supplement mechanism verified; all 162 cards regenerated with Bold font. | `10e4df4` |
| 1.3 | Headline-analyzer rewrite shipped | EN plan text (61ch/149ch); fa/ar 1:1 mirrors; OG cards regenerated. Clock to 2026-10-27. | `6a0b7bd` |
| 3.2+ | en-tehran + fa-muscat snippets | Tehran proof-led (151ch); Muscat ODYPS hook + 2 FAQs. Top-rated/24h claims removed. | `8c7a203` |
| MET | Portfolio % reconciliation | Meta FAQs for ramzarz, soheil, mahsun, rostateb, and tehran-enamel aligned with page facts. | `71a4eed` |
| 0.1b | 10-05 GSC export diffed | `webabc.ir-Performance-on-Search-2026-10-05.xlsx` snapshotted to `CTR-BASELINE-2026-10-05.json` (525 queries). Verdict: OPTIMIZE. | `06ee87a` |
| 0.1c | 10-14 GSC export diffed | `webabc.ir-Performance-on-Search-2026-10-14.xlsx` snapshotted to `CTR-BASELINE-2026-10-14.json` (158 clicks, 34,396 chart impressions). UTM cluster surged >280i. | `351ddde` |
| PERF-1 | Client performance & SW fixes | Fixed `public/sw.js` TypeError; generated missing AVIF assets with `scripts/generate-avif.mjs` (asserted in §14); generated responsive hero images (480/768) and moved ClientRouter to head. | `351ddde` |
| MU-1b | UTM Campaign Guide shipped | UTM query demand surpassed 200i threshold. Published `utm-builder-campaign-tracking-guide-2026` across en/fa/ar (1851/2059/1730w, 7 H2s) with custom WebP/AVIF covers. | `351ddde` |
| CWV-1 | Core Web Vitals 2026 Guide shipped | Published `core-web-vitals-inp-guide-2026` across en/fa/ar (1611/1596/1606w, 7 H2s) covering INP, LCP 4 subparts, CLS, architecture, and AEO/GEO retrieval. | `351ddde` |
| CRO-1 | Direct conversion optimization & phone-consultation path | ToolsCTA dual-path consultation + direct WhatsApp prefilled greeting across 21 tools; FloatingActions prefilled WhatsApp messages (fa/ar/en); contact page direct Google Maps link; navbar consultation modal captcha fallback & honeypot. | `4b77899` |
| PERF-2 | Eliminate render-blocking stylesheets | Set `inlineStylesheets: 'always'` in `astro.config.mjs` to eliminate external `Layout.[hash].css` render-blocking request (saving ~300ms on FCP/LCP; 34 KiB brotli vs 44 KiB separate); loaded `ar-fonts.css` asynchronously via `media="print"` onload swap with `<noscript>` fallback. | `5d248ba` |
| PERF-3 | Flatten critical network dependency tree & eliminate ClientRouter | Removed `ClientRouter` from `Layout.astro` to collapse critical request chain from 3 hops (741ms latency: HTML -> ClientRouter.js -> Layout.css) to 1 hop (331ms HTML-only), completely eliminating the 51ms forced reflow and cutting critical path latency by 55%. | `bfe168a` |
| PERF-4 | Responsive hero 665w candidate & Zaraz edge cache header | Generated exact 665w AVIF/WebP hero images (17 KiB AVIF) matching exact 665×665 rendered container, achieving the full 21.8 KiB Lighthouse savings; aligned `sizes` and preload attributes to `100vw/50vw/665px`; added 1h Cache-Control rule for `/cdn-cgi/zaraz/*` in `public/_headers`. | `26d7ed2` · `13da92d` |
| U-1 | Service areas hubs retitled (en/fa/ar) | Hub title and description updated across `src/i18n/{en,fa,ar}/service-areas.json` to pure hub-and-spoke role, removing city names to prevent cannibalizing individual city pages. | `144bb14` |
| U-2 | Qazvin strategic decision: Pillar | Decided Pillar over write-off (agency home base, 254 impr, PSI 100). Scheduled for post-11-24 execution. | `79530dc` |
| U-3 | Local-proof depth on `/fa/services/local-seo/` | Added 6 pillars (GBP, Neshan/Balad, NAP, citations, reviews, near-me), Qazvin proof (Mehromah Mall, Caspian/Liya), transparent price bands, and cross-links. | `efcf145` |
| U-4 (T1) | T1 rebaseline figures in baseline JSON | Added root `ctr_exclusion` to `CTR-BASELINE-2026-10-05.json` (0.45% with vs 0.65% without webnewstips: 151/33,387 vs 151/23,229). | `c0dce74` |
| U-4 (T10) | FAQPage claim corrected in README | `README.md:24` updated to reflect Google's 2026-05-07 FAQ rich result retirement while maintaining entity & AEO value. | `c0dce74` |
| U-5 (T9) | Shipped `public/ai-catalog.json` | Generated by `scripts/generate-ai-catalog.mjs`: 21 tools + 12 services in 3 locales; built into pipeline and verified by `verify-agentic.mjs` §13. | `54e3d07` |
| Tooling | Safe dependency updates & lint modernized | Safe minor/patch upgrades applied, TypeScript bumped to `6.0.3`, ESLint replaced with `astro check`, version bumped to `1.1.0`. | `add14c4` |
| T3 | Remido title trim across en/fa/ar | Trimmed over-budget titles to cure SERP truncation: EN 65→58ch (`Remido – Kalimba E-Commerce & Warranty | WebABC Case Study`), FA 67→56ch, AR 61→54ch. Aligned in `llms-index.data.json`. | `f131abd` |
| T2 | `(ويب سي)` brand in `/ar/` homepage title | Arabic homepage title updated to include brand string `(ويب سي)` (56 rendered characters) mirroring `/fa/` to capture 285 zero-click impressions at pos 4.9. | `f131abd` |
| P-01 | Nov 7 Production Recovery & Content Refresh | Restored sitemap image assets (285 verified), corrected 9 localized editorial links, added AI catalog schema, fixed keyword density script (`ي`/`ك` and empty phrases), updated speed pricing guide and UTM guide across 3 locales. | `a1bf3af` |
| P-02 | Pre-Publishing Checklist & Layout Standardization | Added `.aeo-quick-answer` definition blocks on SEO & Local SEO, interactive headline analyzer CRO demo, standardized `max-w-7xl` layout bounds across all pages/tools/services/CTA, enforced intrinsic SVG logo dimensions and minimum width, consolidated one-liner copyright footer. | `c0bb9fd` · `301121b` · `cf23547` |

| GEO-1 | Dec 20 6-Layer SEO/AEO/GEO P0–P2 Remediation | Reconciled cross-locale portfolio metrics (`tahami-clinic` +340%, `samake-bartar` PHP 8.4/95+ & slug typo, `remido`, `london-rug-cleaning`); added regional BCP-47 `resolveInLanguage`/`resolveOgLocale` (`ar-OM`, `ar-AE`, `ar-SA`, pan-Arab `ar`); exposed 4 enterprise B2B verticals in `ai-catalog.json` & ARD v0.91 `ard.json` + Mistral `robots.txt` groups; wired WebMCP `start_website_seo_audit` on `HeroSection.astro` and `ProfilePage` `dateCreated`/`identifier`/`WriteAction` stats on `ali-bakhtiari.astro`; optimized 63 non-frozen tool/hub/portfolio titles (`42–60`ch) & descriptions (`130–160`ch) + Arabic `schemaGenerator` orthography; added `.aeo-quick-answer` + `SpeakableSpecification` to `/[lang]/tools/` and `/[lang]/service-areas/`; added structured comparison tables across all 5 table-less guides and search-verified Tier 1–3 primary citations across 55 clock-safe trilingual blog files (`0` uncited clock-safe guides remaining); synced `llms.txt`, `llms-full.txt`, `ai-catalog.json`, and `sitemap-lastmod.json`. | `0731507` · `8e02e0a` · `6d08451` · `b024c2e` · `8b47c00` · `b19a127` · `a8eccf7` · `af5ddc8` · `592777b` |
---

### October 16 optimization release

- **§0.1d / blog evidence correction (2026-10-16), commit `b12647b`:** Re-read latest October 14 GSC workbook; corrected competitor exclusion to Queries-only CTR (92/21,537 = 0.427%), documented equal 28-day decline (78→59 clicks; 24,572→6,299 impressions), and corrected `seo-best-practices` claims with inline Google evidence across en/fa/ar. Publish dates and prior links preserved; updatedDate advanced atomically. Manual validators accept legitimate modification dates; manifest covers nine EN posts. Version 1.3.0. Lint, full build, edge suite and edited-post checks pass. (Evidence review recorded in commit `b12647b`).
- **§0.1d deployment confirmed October 16:** Pushed through `65ed730`; Cloudflare Workers build `c7936cb3-ba40-4fba-ab6a-b16d46fb647f` succeeded. Live EN HTML returned `dateModified: 2026-10-16` and new AI-eligibility paragraph. Freeze three guide versions through November 13; read GSC after reporting lag. Below 100 impressions is inconclusive. At >=100 impressions with EN CTR <=0.297%, inspect query/snippet fit. This observation rule is not a causal claim.


- **§0.1e checklist optimization, commit `fd09918`:** Existing `seo-checklist-2026` improved in en/fa/ar; no new posts. Baseline (92-day October 14 export): FA 0 clicks/133 impressions/position 35.70; EN 2/11/10.36; AR 0/4/12.00. Added evidence/pass criteria table and equal-period measurement procedure; sourced AI eligibility, sitemap and disavow guidance; removed citation guarantees and automatic refresh claims. Preserved titles, descriptions, slugs, publish metadata and prior internal links; updatedDate atomic. Generated lastmod and corpora through full build. EN/FA/AR 1819/1956/1790 words, seven H2 sections and three FAQ each. Manual manifest now covers ten EN posts, not full corpus. Lint (0 errors/warnings; 85 existing hints), build (323 pages; 318 hreflang URLs), edge tests and edited-blog gates pass. Deployed October 16 via `3895d72`; live EN/FA/AR HTML verified with updated date, new evidence table, primary AI source and canonical URL. Cloudflare build `3bb415c1-60f2-4831-8b09-3647e7e93698`.
- **§0.1e falsifiability:** Freeze checklist translations for 28 full days from live deployment. If live October 16, review November 13, with GSC read after 2–3 days lag. Capture first complete post-release 28-day page/query API baseline; workbook totals above are opportunity evidence, not a comparable 28-day control. Leading indicators: successful crawl/indexing and relevant page-query impressions. If FA has >=100 impressions in observation window but still zero clicks, inspect query intent and snippet fit; below 100 impressions is inconclusive. Separate indexed-page metrics from sitewide CTR and AI-citation tests. Existing tool/money-page clocks unchanged.

---

### November 7 production recovery & content refresh

- **November 7 recovery & refresh integrated into `ascii`.** Brings the sitemap image validation, nine article link corrections, AI catalog schema, regional coverage wording, and FAQ/PAA tool copy updates across en/fa/ar. Also fixes empty phrase and Persian/Arabic letter handling (`ي`/`ك`) in the keyword-density examples.
- **Content refresh:** Updated the existing speed-pricing and UTM campaign guides and the speed service in en/fa/ar. The pricing guide explains scope, quote comparison, and lab versus field verification. The UTM guide cites Google Analytics documentation for attribution and channel rules. The UTM builder preserves existing query parameters and fragments.
- **Speed query baseline, Oct 10–Nov 6.** The exact FA query `قیمت بهینه سازی سرعت` produced zero clicks on 20 guide impressions at position 14.0 and zero clicks on 18 service impressions at 62.3. Compare the same query across both URLs 28 full days after deployment plus reporting lag. Record clicks, impressions, and position, and separate consultation clicks from verified inquiries.
- **UTM baseline, Oct 10–Nov 6.** The EN builder had zero clicks on 903 impressions. Exact `url builder` had zero clicks on 347 impressions at position 30.3. Keep that query separate from campaign tagging intent. Check link generation on all three live tools within one day of deployment. Read the guide and tool separately after 28 full days plus reporting lag. Treat fewer than 100 target impressions as inconclusive for a snippet test.

### November 17 full-site AEO/SEO/GEO, content & UI/UX release (v1.9.0)

- **Technical AEO/SEO/GEO infrastructure (`2026-11-17`):** Expanded `public/robots.txt` to 16 explicit AI search/citation crawlers with RFC 9309-compliant `/private/` and `/api/` blocks; added `SpeakableSpecification` JSON-LD to `ToolLayout.astro`, `serviceSchema.ts`, and enterprise B2B pages (`industrial-web-design`, `export-web-design`, `enterprise-automation`); eliminated duplicate `#webpage` JSON-LD across all 33 service URLs via `<FAQ emitWebPage={false} />`; expanded `/[lang]/services/` hub from 8 to all 11 core services plus 3 Enterprise B2B tracks (14 `ItemList` entries); updated per-locale `llms-guidance.md`, `llms.txt`, `llms-full.txt`, and `ai-catalog.json`.
- **Services, regional hubs & blog corpus (`2026-11-17`):** Added 40–60 word `.aeo-quick-answer` capsules across all 11 services, service areas, enterprise B2B pages, and cost calculator; added benchmark/comparison tables (`WebDevContent`, `WordpressContent`, `EcommerceContent`, `AuditMaintenanceContent`, `cost-calculator.astro`); aligned `fa` H2 `قیمت بهینه سازی سرعت سایت` and `محاسبه آنلاین هزینه طراحی سایت وردپرس ۲۰۲۶`; synced `moz-title-checker-alternatives` (2026-11-13 GSC 320 impressions) and `web-development-guide-2026`; published two new trilingual GEO guides (`schema-markup-json-ld-seo-guide-2026` and `multilingual-seo-hreflang-rtl-guide-2026`, 42 slugs × 3 locales = 126 `.mdx` files, all passing `verify-blog-parity.py` with WebP/AVIF covers).
- **UI/UX & RTL accessibility (`2026-11-17`):** Added `/tools` and Enterprise B2B/Support links to `Navbar.astro`, wired `cost-calculator.astro` consultation modal with pre-filled configuration summary, replaced UI emojis with accessible SVGs, removed unverified percentage/rating claims, migrated physical directional classes to logical CSS properties (`start-*`/`end-*`/`ms-*`/`pe-*`), and fixed dynamic locale font classes (`font-sans`/`font-persian`/`font-arabic`).

### December 16 SEO/AEO/GEO/CRO & editorial release (v1.11.0)

- **Entity graph, schema & Arabic CWV (`2026-12-16`):** Fixed `Layout.astro` `Organization.description` pollution (now uses stable localized agency summary instead of per-page `pageDescription`), added `foundingDate: '2016'` and `founder` `@id` link, added `ibm-plex-sans-arabic-700-arabic.woff2` high-priority preload on `/ar/`, and added `<link rel="ai-catalog">` head discovery. Unified homepage `founderPersonSchema` `@id` with `/[lang]/about/ali-bakhtiari/#person`, added `OfferCatalog` JSON-LD for pricing bands, added `SpeakableSpecification` support to `FAQ.astro`, fixed broken `webabc.webp` logo reference in `blog/[slug].astro`, localized `ali-bakhtiari.astro` (`loading="eager" fetchpriority="high"`), replaced unverified `500+`/`98%` claims on `about.astro` with verifiable repo metrics (`10+`/`17`/`21`), and removed dead `src/lib/schema.ts`, `src/i18n/index.ts`, and `src/utils/clipboard.ts`.
- **CRO telemetry, WebMCP & consultation localization (`2026-12-16`):** Added PII-free `window.__webabcTrack` conversion helper (Zaraz/`gtag`/`dataLayer`) for `phone_click`, `whatsapp_click`, `email_click`, `resource_download`, `audit_request_start`, `consultation_modal_open`, and `generate_lead`. Fixed hardcoded Persian validation/error copy in `consultation.astro` inline script, preserved dark-mode topic chip styles, linked benchmark cards to source portfolio pages, replaced `🔒` emoji with SVG, added WebMCP `toolname`/`tooldescription`/`toolautosubmit` form attributes (`consultation.astro`, `contact.astro`, `Navbar.astro`), and removed unverified `100/100 PageSpeed` guarantees in `ToolsCTA.astro`.
- **Regional service areas & cross-linking (`2026-12-16`):** Narrowed non-HQ city schemas (`dubai`, `tehran`, `muscat`, `riyadh`, `abu-dhabi`) to `Service` without fabricated local `PostalAddress` storefronts (`qazvin` left untouched under its Jan 24 freeze), scrubbed all `Vision 2030` / `24/7` / `سئو تضمینی` / `rank #1` strings across `en`/`fa`/`ar`, enriched non-Qazvin cities with `quickAnswer`, `projectScope`, and localized FAQs, and added contextual regional delivery links from `index.astro`, `WebDesignContent.astro`, and `WebDevContent.astro` (including `/service-areas/qazvin/`).
- **Zero-click CTR & staggered editorial publish (`2026-12-16`):** Rewrote `keyword-density-analyzer-script` (EN/FA/AR) and `web-development-guide-2026` (EN/FA/AR) titles/descriptions within 60ch/150–160ch caps, scrubbed em-dashes, and bumped `updatedDate: '2026-12-16'`. Published staged `wordpress-website-quote-brief` across `en`/`fa`/`ar` with WebP/AVIF covers, `/downloads/wordpress-website-quote-brief.csv`, and `llms-index.data.json` parity.
- **Falsifiability window (`2026-12-16`):** Observe full 28-day window Dec 17 – Jan 13, readable from Jan 16 after GSC reporting lag (keeping Nov 29 → Dec 27 and Qazvin → Jan 24 clocks intact). Track CTR lift on `keyword-density-analyzer-script` (baseline 187 impr / 0 clicks / pos 7.3) and `web-development-guide-2026` (150 impr / 0 clicks / pos 5.5), indexing & impressions for `wordpress-website-quote-brief`, non-brand clicks across regional hubs, and PII-free lead events. Note: `asreseo-cde_mcp` `cde_execute` was disabled during execution (`bing_sitemaps` verified 339 URLs crawled 2026-12-14).

### December 16 live-GSC optimization release (v1.13.0)

- **Sitewide E-E-A-T, GEO & CRO upgrades (`2026-12-16`):** Added `dateModified` (`2026-12-16`) and founder `Person` node links (`/[lang]/about/ali-bakhtiari/#person`) to non-frozen `ToolLayout.astro`, `serviceSchema.ts`, `about.astro`, `consultation.astro`, and homepage `FAQ.astro`; added explicit Web Architecture comparison matrix & lab-labeled portfolio benchmarks to `[lang]/index.astro`, `about.astro` (plus agency comparison & FAQ), `AuditMaintenanceContent.astro`, and `LocalSeoContent.astro`; upgraded `ToolsCTA.astro` (`!isFrozen`), `CTA.astro`, `services/[slug].astro`, and `consultation.astro` buttons to action+benefit CTAs with risk-reversal microcopy linking to `/[lang]/consultation/` and `/[lang]/portfolio/`. Frozen clocks (`faq-generator`, `cost-calculator`, `seo-best-practices`, `technical-seo-audit-guide-2026`, `monthly-seo-report-template`, and `qazvin`) left strictly untouched.
- **GSC top opportunities (`2026-09-15`–`2026-12-13` baselines):** Added pixel-limits quick-jump nav, 48–58 word `.aeo-quick-answer` capsule, and Moz/character-counter comparison table to `headline-analyzer` (3,517i / 10c / pos 18.6 across `seo title checker` 552i@10.7 and sibling queries) while removing the unverified `36%` claim; refreshed `utm-builder` titles/descriptions, 5-item `FAQPage` schema, and GA4 `utm_medium` vs `gclid` trade-off table (1,000+i / pos 28–38); resolved `قیمت بهینه سازی سرعت` MODERATE cannibalization (103i, score 48) by differentiating `fa/services/speed-optimization/` vs `fa/blog/website-speed-optimization-pricing-guide-2026/` (pos 16.1, 5.88% CTR); and updated `best-seo-tools` across `en`/`fa`/`ar` (EN 52i / 0c / pos 9.8; AR 61i / 0c / pos 18.0) with free-vs-paid stack tables and atomic `updatedDate: '2026-12-16'`.
- **Shared falsifiability window (`2026-12-17` – `2027-01-13`, read `2027-01-16`):** Re-query `sc-domain:webabc.ir` in GSC + AsreSEO CDE on Jan 16 after lag to evaluate: (1) `headline-analyzer` page-1 position & CTR progression on `seo title checker` / `title checker` cluster, (2) `utm-builder` impression/position lift on `url builder` queries, (3) `قیمت بهینه سازی سرعت` winner consolidation on the pricing guide vs service page, (4) `best-seo-tools` EN/AR CTR progression above 0%, and (5) `wordpress-website-quote-brief` + `/consultation/` indexing and `__webabcTrack` GA4 conversion events.

### December 16 GEO & Content Expansion Release (v1.14.0)

- **Untouched service & hub GEO/E-E-A-T upgrades (`2026-12-16`):** Added `.aeo-quick-answer` executive summary, verified 4-project lab/conversion benchmark table (`London Rug Cleaning`, `Tehran Enamel`, `Mapfan`, `Mehromah Qazvin`), 3-item `FAQPage`, `CollectionPage` `dateModified`/`author`/`Person`/`speakable` schema, and visible engineering attribution bar to `[lang]/portfolio/index.astro` (baseline GEO 74). Added structured engineering trade-off & matrix tables (`WebDesignContent.astro`, `MarketingServiceContent.astro`, `export-web-design.astro`, `industrial-web-design.astro`, `enterprise-automation.astro`) alongside `dateModified`/`Person` schema and visible `<time datetime="2026-12-16">` attribution strips. Enriched non-Qazvin `[lang]/service-areas/[slug].astro` with `WebPage` `dateModified` and visible attribution while keeping `qazvin` (`2027-01-24` freeze) untouched.
- **Cover image de-duplication & 4 live blog cluster upgrades (`2026-12-16`):** Generated bespoke dark-slate editorial covers (`1200x675` WebP + AVIF) for `modern-ui-ux-trends` and `website-speed-optimization-guide-2026` resolving shared cover image collisions (`web-design.webp`, `website-speed-optimization.webp`). Refreshed `seo-checklist-2026`, `oman-web-design-seo-guide-2026`, `modern-ui-ux-trends`, and `website-speed-optimization-guide-2026` across `en`/`fa`/`ar` with structured comparison tables, GEO verification gates, explicit lab-vs-CrUX field labeling, em-dash scrubbing, aligned `readTime`, and `updatedDate: '2026-12-16'`.
- **Staged GCC quick-win guide (`2026-12-16` → Jan 15, 2027 slot):** Drafted trilingual `docs/editorial/arabic-seo-gcc-bilingual-guide-2027/{en,fa,ar}.mdx` + `README.md` + `assets/arabic-seo-bilingual-qa.csv` + cover image `arabic-seo-gcc-bilingual-guide-2027.{webp,avif}` covering Arabic orthographic search matching, regional `hreflang` granularity, logical RTL CSS, and GCC local conversion flows (staggered per `AGENTS.md` §2.10).
- **Falsifiability window (`2026-12-17` – `2027-01-13`, read `2027-01-16`):** Track AsreSEO `geo_composite_audit` citation/AI Mode lift on `portfolio/`, `export-web-design/`, `services/web-design/`, `services/content-creation/`, `services/link-building/`, `service-areas/muscat/`, `seo-checklist-2026/`, and `oman-web-design-seo-guide-2026/`, plus GSC non-branded impressions and CTR post-deployment. Frozen items (`seo-best-practices`, `technical-seo-audit-guide-2026`, `faq-generator`, `cost-calculator`, `monthly-seo-report-template`, `qazvin`) untouched.

### December 16 GSC Crawl-Budget & Indexing Hygiene Release (v1.15.0)

- **GSC Page Indexing 7-bucket audit (`2026-12-11` snapshot):** Verified 6/7 `Not found (404)` URLs (`-2025` blog slugs & `modern-web-development`) already return live `301` redirects (ready for GSC `Validate Fix`), `Excluded by 'noindex' tag` (4 URLs on `/fa/404*` and `/ar/404*`) intentionally returns HTTP `404` + `noindex, follow`, and `Page with redirect` (254 URLs) reflects expected trailing-slash/HTTPS/non-www/legacy canonicalization with zero bare HTML hrefs in `dist/`.
- **Crawl waste & internal 404/privacy link fixes (`2026-12-16`):** Added `Disallow: /api`, `/*?tag=`, `/*?category=`, `/*?q=`, and `/*?ver=` across all crawler groups in `public/robots.txt` to eliminate 160+ parameterized crawls (`133` Alternate-with-canonical + `28/42` Crawled-not-indexed); moved UI filter state (`portfolio/[slug].astro`, `portfolio/index.astro`, `blog/index.astro`) from query params to URL `#hash` fragments (with query fallback); updated `Navbar.astro` language switchers on 404 views to link to `/${lang}/` instead of `/${lang}/404/`; normalized `404.astro` schema `@id`/`url`, `blog/[slug].astro` & `service-areas/[slug].astro` 404 redirects, and `security.txt` privacy policy links to trailing-slash URLs. Frozen items strictly untouched.

### December 16 Internal Linking & 404 Validation Release (v1.15.1)

- **Service-hub internal linking (`2026-12-16`):** Added contextual cards linking from high-authority service hubs (`WordpressContent.astro`, `SeoContent.astro`, `WebDesignContent.astro`) across `en`/`fa`/`ar` to `wordpress-seo-optimization-guide-2026`, `schema-markup-json-ld-seo-guide-2026`, `ai-search-optimization-guide-2026`, `multilingual-seo-hreflang-rtl-guide-2026`, `seo-services-pricing-guide-2026`, `mobile-first-web-design-guide-2026`, and `website-development-costs` to accelerate recrawl/indexing of non-indexed canonical guides without deleting distinct intents. Frozen items strictly untouched.

### December 20 Ahrefs Site Audit Remediation Release (v1.17.0)

- **Broken links, 404s & `noindex` cascade (`2026-12-20`, commits `928e19a` · `63f3438`):** Repaired `/<lang>/tools/meta-tag-generator/` internal link typo to canonical `/<lang>/tools/meta-generator/` across `src/content/blog/{en,fa,ar}/seo-checklist-2026.mdx` and `llms-full.txt` corpora, and added 1:1 `301` redirects in `worker.ts` (`STATIC_REDIRECTS`) and `public/_redirects`, resolving Ahrefs' `Page has links to broken page (3)`, `4XX page (3)`, `404 page (3)`, and `Noindex page (3)` warnings simultaneously.
- **Enterprise B2B `Service` schema & `dateModified` / `<lastmod>` parity (`2026-12-20`, commits `a34c3f6` · `35ae509` · `984648e` · `beddd00`):** Replaced bare price-less `PriceSpecification` nodes on `industrial-web-design.astro`, `export-web-design.astro`, and `enterprise-automation.astro` with valid `Service` `OfferCatalog` items (keeping agency pages strictly off fake `Product` schema per Google guidelines); enabled `date`/`updatedDate` in `portfolio` Zod schema and emitted `dateModified` across all 51 portfolio case studies and 24 non-frozen static/hub pages; synced `scripts/resolve-sitemap-lastmod.mjs` with explicit template and frontmatter dates. All 6 frozen clocks (`seo-best-practices`, `technical-seo-audit-guide-2026`, `faq-generator`, `cost-calculator`, `monthly-seo-report-template`, `qazvin`) strictly untouched.
- **IndexNow submission & Worker key test (`2026-12-20`, commit `861ec57`):** Added `scripts/submit-indexnow.mjs` (`npm run indexnow` / `npm run indexnow:all`) reusing `public/a80a679f84dbefed20bf85a111725390.txt` to submit changed canonical sitemap URLs (excluding root `302` `/`, `404` paths, and `.md` `noindex` siblings) and added §16 Worker verification in `scripts/verify-agentic.mjs`. Paste key `a80a679f84dbefed20bf85a111725390` in Ahrefs Project Settings → Site Audit → Crawl Settings → IndexNow and re-crawl after deploy to verify 0 broken-link/404 errors.

#### Search Console Baseline (November 6, 2026 cutoff)

Web Search, domain property `sc-domain:webabc.ir`. Dates are inclusive and follow GSC's Pacific reporting calendar.

| Property period | Clicks | Impressions | CTR | Avg. position |
|---|---:|---:|---:|---:|
| Oct 10–Nov 6 | 45 | 4,333 | 1.04% | 24.46 |
| Sep 12–Oct 9 | 59 | 7,553 | 0.78% | 19.99 |
| Oct 7–Nov 3 | 44 | 4,091 | 1.08% | 25.88 |
| Sep 9–Oct 6 | 68 | 9,884 | 0.69% | 17.85 |

## 2. Open Work

[Editorial queue](../editorial/README.md) · [Latest GSC comparison](GSC-DATA-2026-12-25.json)

| When | Remaining action |
|---|---|
| Next deployment | Check restaurant guidance and links in all three regional SEO guides. Verify quote starts and accepted submissions against the configured analytics destination. |
| Dec 30 | Reinspect the three title-rewrite URLs and EN local SEO guide. Check the November 29 batch through Dec 27, excluding the longer Qazvin test. Use the page and query baselines below. |
| Jan 16 | Review the Dec 16 batch through Jan 13. Check the Persian speed pricing query for position 15 or better and one click per week. Check the EN UTM exact query against 200 impressions in 28 days. Review the title analyzer, regional pages and WordPress brief. |
| Jan 19 | Compare Dec 19 title troubleshooting and Soheil results with the pre-release baseline. Separate tool queries from troubleshooting and store exits from project inquiries. |
| Jan 25 | Compare Muscat agency and service queries after 28 full days plus three days of lag. Check indexing and referral traffic from the revised guides. |
| Jan 27 | Assess Qazvin through Jan 24. Preserve its eight-week window. |
| Measurement | Validate GA4 destination, successful form delivery and lead attribution. Complete the GEO sample and portfolio verification in section 4. |
| Regional follow-up | Revisit Dubai versus generic web design intent when more city-specific queries appear. After the experiment, clarify cost and timing in regional summaries using verified project scope. |

## 3. Evidence and release baselines

### December 25 production verification and follow-up

- Verified the production content from e9e8f92, 06d383d, 9530328 and 2ab195b on December 25. Release commit c4794af was the local and remote main reference. HTTP content alone does not identify the Cloudflare build. All nine articles returned 200 with self-canonicals, four language annotations and entries in the 348-URL sitemap. All three feeds led with the Muscat guide. The worksheet matched the repository. Markdown versions of the new guide had noindex and canonical headers. The public AI catalog returned JSON.
- [Regional GSC rows and Arabic mobile lab check](GSC-REGIONAL-2026-12-25.json). The Arabic homepage led with the Arabic brand and WebABC. Lighthouse mobile LCP measured 1.1 seconds in one lab run. Two Persian Dubai design phrases had four impressions combined, too few to justify splitting a page.
- Ten restaurant queries on the EN Muscat page received 46 impressions and zero clicks from Nov 26 through Dec 23. Added a bilingual menu and reservation check to the Middle East guide in en/fa/ar locally. Compare informational and agency queries across the guide and service page after 28 full days plus three reporting days. Keep the service page unchanged during its active test.
- Local form changes require provider acceptance before returning success. Quote, phone, WhatsApp and worksheet events passed simulated mobile checks in three locales. Provider rejection, empty response, exception and acceptance passed mock tests. No live email was sent. Confirm the actual GA4 destination and inbox receipt separately. Never treat a quote click as a confirmed inquiry.

### December 25 pre-release inspection

Both submitted WebABC sitemaps returned zero warnings and errors. Google last downloaded sitemap-0.xml on Dec 21 and sitemap.xml on Dec 20. The public sitemap contained 345 URLs and the English feed led with the title rewrite guide. The Muscat article was absent.

URL Inspection confirmed the English monthly report and technical audit are indexed with matching Google canonicals. All three title rewrite pages and the English local SEO guide were discovered but had no reported crawl or Google canonical. The related title-writing guide now links to the troubleshooting worksheet in each locale locally. Recheck after deployment.

Local build checks found main-content Qazvin links on the homepage and web-development page in all three languages. The Tehran, Dubai and Muscat pages have regional summaries. These describe scope but leave cost and timeline unclear. Avoid repeating unverified project metrics.

### December 25 local SEO and Muscat release

[Final GSC web data](GSC-DATA-2026-12-25.json) shows 21 clicks and 2,843 impressions for Nov 25-Dec 22, compared with 41 and 5,573 for Oct 28-Nov 24. Six reported interior design queries accounted for 139 impressions and no clicks. No matching rows returned in the comparison window. This repeats the signal in the overlapping December 19 report. Do not add the totals together.

The agency selection article covers bilingual project evaluation and includes a proposal worksheet. The general local SEO guide covers profile and branch audits. Keep the Muscat service page focused on hiring. Compare each URL separately on these queries, including sitewide clicks and the share going to the service page. Read Dec 26-Jan 22 on Jan 25.

### December 19 traffic investigation

[Segment data](GSC-SEGMENTS-2026-12-19.json) compares Oct 23-Nov 19 with Nov 20-Dec 17. Desktop lost 2,384 impressions out of the property decline of 2,490. Mobile lost only 101 impressions but 14 clicks. Iran lost 12 clicks and the US lost six. Country, device, page and query cuts overlap.

- The English SEO guide fell from 2,140 to 459 impressions and seven to zero clicks. Its daily impressions fell from 120 on Nov 20 to three on Nov 27, before the Nov 29 rewrite. The exact on-page question improved in average position while losing impressions. Most page impressions cannot be attributed to named queries. Avoid attributing the drop to a single term or release.
- The UTM builder lost 371 impressions and had no clicks in either period. The exact url builder query slipped from position 34.2 to 57.1. The English homepage lost eight clicks overall. Its webabc query went from 21 clicks on 38 impressions to 12 on 21, with similar click rates.
- No current indexing failure in the inspected sample. Historical ranking shifts, changes in demand and result composition cannot be separated fully with these exports. On Dec 30 check the guide by query and device, then Jan 16 check the builder. Preserve the experiment dates.
- Local follow-up: corrected title preview and hreflang guidance in the WordPress guide and added a worked traffic diagnosis to the marketing guide in all three languages. Compare relevant referrals and search queries 28 full days after deployment plus three days of lag.

### December 19 Search Console review

[Final web data and ten inspections](GSC-DATA-2026-12-19.json). Nov 20–Dec 17 had 19 clicks and 3,080 impressions against 45 and 5,570 on Oct 23–Nov 19. All ten samples were indexed with matching canonicals. Recheck the EN SEO guide on Dec 30 and UTM builder on Jan 16. These comparison windows span releases and cannot establish cause.

- Soheil Accessory project detail (verified live Dec 19, en/fa/ar, a8d4975). Two exact Persian brand queries contributed 229 and 67 impressions with no clicks. Clarified store versus project intent and removed unsupported performance claims. Compare project inquiries and store exits separately after 28 full days plus three reporting days (Jan 19 for a Dec 19 launch).
- Six interior design query rows had 139 impressions in aggregate. No matching rows returned previously. See the December 25 release. Compare informational and hiring queries separately from the Muscat page after release.
- Google skill runner on this checkout uses HOME="$PWD/.secrets/gsc" and a read-only authorization separate from older tokens. The temporary runtime used Dec 25 is /private/tmp/webabc1225. Rebuild that runtime with the skill setup if cleared.

### December 19 title troubleshooting guide (verified live, ebbea88)

The refreshed export through December 17 shows 40 impressions for the exact query `seo check page title` on the English analyzer. The title checker cluster informs the choice of topic. Demand for the exact troubleshooting question remains unmeasured.

Verified three localized articles and Soheil case studies with matching canonicals, four alternates and sitemap entries. All three RSS feeds and llms.txt indexes list the article. The public worksheet matched the repository byte for byte. Compare troubleshooting queries separately from tool queries after 28 full days plus three days of reporting lag. For a December 19 launch, review December 20–January 16 on January 19. After the analyzer experiment closes, revise claims of exact Google previews and fixed pixel limits against [Google’s title link guidance](https://developers.google.com/search/docs/appearance/title-link).

### November 29 growth batch

Verified live by **17:14 Tehran time on November 29, 2026**. The report, refreshed guides, Qazvin and both tools returned HTTP 200 in English, Persian and Arabic. All 12 sampled report, Qazvin and tool URLs had the intended canonical, alternate URLs and sitemap entries. Each RSS feed listed its localized report first. The production worksheet and cover matched the local files. Both FAQ export formats and calculator quote prefill passed tests of the production scripts with simulated DOM inputs. Form delivery and analytics still need live verification.

The live changes match content introduced by `ca61948`, `70d42f9` and `35c138c`. The Cloudflare deployment revision and exact timestamp remain unverified. Using November 29 as the first verified live date, read the 28-day window of November 30–December 27 from December 30. Review the eight-week Qazvin window ending January 24 from January 27.

| Item | Change | Evidence and review |
|---|---|---|
| G-01 · SEO Best Practices | Revised title, description and intro in en/fa/ar. Added a worked measurement procedure and a link to the reporting template. | Nov 1–28 EN URL: 5 clicks and 2,175 impressions. Exact on-page question: 2 clicks and 20 impressions. Compare the same on-page query set, impressions, position and device mix. With fewer than 100 relevant impressions, leave the CTR verdict open. |
| G-02 · Technical SEO Audit | Added a repeatable declared-versus-Google canonical check. Replaced the unsupported outcome in the Zeytoun Masoud example with documented site scope and a sampling procedure. | Check the case-study source, URL Inspection link and alternate pages at launch. Compare index coverage and relevant audit-intent queries in the first complete window. |
| G-03 · FAQ generator | Localized the starter examples and corrected the metadata, visible answer and FAQPage JSON-LD about Google’s discontinued FAQ rich result. | Google ended FAQ rich results on May 7, 2026. Test both generated formats in each locale on release. Baseline EN exact query `faq schema generator`: 0 clicks, 23 impressions and position 42.5. Read query fit and tool use after 28 days. [Google Search documentation updates](https://developers.google.com/search/updates#may-2026). |
| G-04 · Qazvin and cost calculator | Added local scoping guidance and portfolio evidence to Qazvin. Clarified the calculator estimate and quote handoff. | Qazvin exact query `طراحی سایت در قزوین`: 0 clicks, 90 impressions and position 61.1. Re-read after eight weeks, retaining the ≤20 stretch target. Persian calculator’s WordPress query: 1 click, 108 impressions and position 16.3. Check the quote handoff at release and report confirmed leads separately. |
| G-05 · Monthly SEO report | Added a trilingual reporting template with a dated WebABC example. | Related query `seo report 2026` recorded 0 clicks, 49 impressions and position 27.5 on the best-practices guide. Verify all canonical variants are discoverable, then track reporting/template queries and worksheet use alongside the guide. |

Use the [November 29 baseline](GSC-DATA-2026-11-29.json) for the pre-release read. Keep the UTM and speed-pricing refresh windows intact.


### Historical decisions

- **Calculator:** Persian WordPress cost query reached position 16.3 on 108 impressions, meeting the ≤20 threshold. The calculator owns estimate intent.
- **Headline analyzer and Moz alternatives:** The EN tool averaged about 10 impressions per day. The historical >100/day CTR threshold was unmet. Keep the headline analyzer as the tool destination and the Moz article as supporting education.
- **Remido brand and SEO pricing:** No exact Remido or SEO pricing guide page/query rows returned in the focused cuts. Keep the verdict open at this volume and defer generic pricing expansion.
- **Commercial pages:** November Qazvin and Tehran reads did not reach the 20-position improvement threshold. EN web design moved from 29.0 to 52.2 in adjacent windows, despite improvement against the old 87.9 checkpoint. See the [baseline](GROWTH-PLAN-2026-11-29.md) for the full comparison.
- **Agency profiles:** Agency LinkedIn, X and Instagram are already wired into the rendered Organization schema. See the completed ledger for the original change.

## 4. Access and Evidence

- **GA4:** Provide property access or a configured `ga4_property_id` for organic and AI referral reporting.
- **Portfolio metrics:** Reconcile conflicting Remido, Odyps and Samake result figures against project evidence before using them in copy.
- **GEO baseline:** Run the same prompts across ChatGPT Search, Perplexity, Google AI Overviews and Gemini. Record timestamp, locale, platform, whether the feature appeared, brand mention and linked canonical URL. Keep prompt observations separate from Google’s generative AI impression data.
  1. `best free seo title checker 2026`
  2. `how much does a website cost in 2026`
  3. `technical seo audit checklist`
  4. `web design agency qazvin` / `طراحی سایت در قزوین`
  5. `best headline analyzer tool`

## 5. Rules of Engagement & Invariants

1. **New Blog Posts:** Address distinct search intent and add original, verifiable value. Release locales together with matching slugs and actual publication dates.
2. **Never Edit Mid-Clock:** Respect all scheduled falsifiability clocks. Editing a page mid-clock invalidates search measurement.
3. **No Prohibited Schema:** Do not add `SearchAction`, `BreadcrumbList` on homepages, `QAPage`, `HowTo`, or fabricated ratings. Keep `FAQPage` for entity context without claiming SERP rich results.
4. **Permanent Root 302:** Never change root `/` geo-redirect to 301.
5. **Exact Slugs & Hreflang Parity:** Slugs must remain byte-identical across `en`, `fa`, and `ar`. `verify-hreflang-parity.mjs` must gate every build.
6. **No Indexing API Abuse:** Indexing API is strictly reserved for `JobPosting` and livestream video content per Google guidelines.
