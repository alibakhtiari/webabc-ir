/**
 * Single source of truth for JSON-LD identity construction and BCP-47 locale
 * tags across multilingual and regional GCC routes.
 *
 * `FAQ.astro`, `Breadcrumbs.astro` and the blog page template each derive the
 * same page URL from `Astro.url` independently. Import from here instead of
 * re-deriving so entity `@id`s and regional `inLanguage` codes never drift.
 */
export const SITE_ORIGIN = "https://webabc.ir";

const FROZEN_AR_SLUGS = new Set([
  "qazvin",
  "service-areas/qazvin",
  "faq-generator",
  "tools/faq-generator",
  "cost-calculator",
  "tools/cost-calculator",
  "seo-best-practices",
  "blog/seo-best-practices",
  "technical-seo-audit-guide-2026",
  "blog/technical-seo-audit-guide-2026",
  "monthly-seo-report-template",
  "blog/monthly-seo-report-template",
]);

function normalizeRouteKey(routeOrSlug = ""): string {
  return routeOrSlug
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/[^/]+/, "")
    .replace(/^\/?(?:en|fa|ar)\//, "")
    .replace(/^\/+|\/+$/g, "");
}

/**
 * Resolve Schema.org BCP-47 `inLanguage` per route:
 * - `en` -> `en-US`
 * - `fa` -> `fa-IR`
 * - `ar` -> regional GCC subtag (`ar-OM`, `ar-AE`, `ar-SA`) when the route
 *   targets Oman/Muscat, UAE/Dubai/Abu Dhabi, or Riyadh/Saudi; otherwise
 *   pan-Arab Modern Standard Arabic (`ar`). Preserves `ar-SA` on active Nov 29
 *   falsifiability-clock pages until their measurement window closes.
 */
export function resolveInLanguage(lang: string, routeOrSlug = ""): string {
  if (lang === "en") return "en-US";
  if (lang === "fa") return "fa-IR";
  if (lang !== "ar") return "fa-IR";

  const key = normalizeRouteKey(routeOrSlug);
  if (FROZEN_AR_SLUGS.has(key)) return "ar-SA";
  if (/(?:^|\/|-)(?:muscat|oman)(?:\/|-|$)/.test(key)) return "ar-OM";
  if (/(?:^|\/|-)(?:dubai|abu-dhabi|uae)(?:\/|-|$)/.test(key)) return "ar-AE";
  if (/(?:^|\/|-)(?:riyadh|saudi)(?:\/|-|$)/.test(key)) return "ar-SA";
  return "ar";
}

/**
 * Resolve OpenGraph `og:locale` (`language_TERRITORY`) matching the active
 * route's regional target while keeping pan-Arab pages on `ar_AR`.
 */
export function resolveOgLocale(lang: string, routeOrSlug = ""): string {
  const bcp47 = resolveInLanguage(lang, routeOrSlug);
  if (bcp47 === "ar") return "ar_AR";
  return bcp47.replace("-", "_");
}

/** Canonical page URL: origin + pathname with enforced trailing slash. */
export function canonicalPageUrl(pathname: string): string {
  const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return `${SITE_ORIGIN}${withSlash}`;
}

/** The page's WebPage node identity (`…/#webpage`). */
export function webpageId(pageUrl: string): string {
  return `${pageUrl}#webpage`;
}

/** The page's BreadcrumbList identity (`…/#breadcrumb`). */
export function breadcrumbId(pageUrl: string): string {
  return `${pageUrl}#breadcrumb`;
}

/** Per-language WebSite identity — matches `createWebsiteSchema` in Layout. */
export function websiteId(lang: string): string {
  return `${SITE_ORIGIN}/${lang}/#website`;
}

/**
 * Serialize JSON-LD or inline JSON safely for `<script set:html={...}>`.
 * Escapes `<` as `\u003c` so strings can never prematurely close a `</script>`
 * tag while keeping normal JSON output byte-identical.
 */
export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
