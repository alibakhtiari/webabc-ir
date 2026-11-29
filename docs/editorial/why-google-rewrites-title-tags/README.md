# Why Google Rewrites Your Title Tag

Proposed release December 4, 2026. This draft fills the missed November 24 editorial slot. Set both dates in each locale to the actual day of publication.

The November 1–28 Search Console export showed 148 impressions on the English headline analyzer for the exact query `seo check page title`, plus 13 for `title tag tester` and 12 for `title tag preview`. These rows inform the topic. The article uses an expressly fictional case and a diagnostic worksheet to cover post-publication checks.

- Move the localized MDX files into `src/content/blog/{en,fa,ar}/why-google-rewrites-title-tags.mdx`.
- Copy the WebP and AVIF covers from `assets/` into `public/images/blog/`. The original diagram depicts the three title observations from the fictional case.
- Copy `assets/google-title-link-qa.csv` into `public/downloads/` and allow the exact public file in `.gitignore`. The CSV contains one fictional row and one starter row.
- Update the machine-readable blog index, run the site checks and confirm all three live articles and the download.
