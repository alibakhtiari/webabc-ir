# Website Redesign SEO Migration Checklist

Editorial slot December 8, 2026. Set the initial `date` and `updatedDate` to the actual publication date when promoting this draft. The three locale files live outside Astro’s content collection until release.

- Move the MDX files into `src/content/blog/{en,fa,ar}/website-redesign-seo-migration-checklist.mdx`.
- Copy the original WebP and AVIF diagram from `assets/` into `public/images/blog/`. Both show the article’s fictional route map.
- Copy the CSV from `assets/` into `public/downloads/` and allow that exact public file in `.gitignore`. The worksheet contains fictional addresses and blank verification columns.
- Verify the download and all three locale pages, run the two manual blog checks, and run the full Astro build.
