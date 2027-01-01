import { Resend } from "resend";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_EMAIL_TO?: string;
  CONTACT_EMAIL_FROM?: string;
}

// Entrypoint Cloudflare Workers runs via `cloudflare.config.ts` (`bun run deploy` / `cf deploy`).

const PERSIAN_COUNTRIES = ["IR", "AF", "TJ"];
const ARABIC_COUNTRIES = [
  "SA",
  "AE",
  "QA",
  "KW",
  "BH",
  "OM",
  "IQ",
  "EG",
  "LB",
  "JO",
  "SY",
  "YE",
  "PS",
  "SD",
  "LY",
  "MA",
  "DZ",
  "TN",
  "MR",
];

// Only the real production domain should be indexable. Any other hostname this
// Worker answers on (workers.dev preview URL, staging domains, etc.) gets a
// noindex header so it can never compete with the canonical site in search.
const CANONICAL_HOST = "webabc.ir";
const CONTENT_SIGNAL = "ai-train=yes, search=yes, ai-input=yes";

export const STATIC_REDIRECTS: Record<string, string> = {
  // Sitemaps & Feeds
  "/sitemap.xml": "/sitemap-index.xml",
  "/sitemap_index.xml": "/sitemap-index.xml",
  "/post-sitemap.xml": "/sitemap-index.xml",
  "/page-sitemap.xml": "/sitemap-index.xml",
  "/product-sitemap.xml": "/sitemap-index.xml",
  "/category-sitemap.xml": "/sitemap-index.xml",
  "/product_brand-sitemap.xml": "/sitemap-index.xml",
  "/product_cat-sitemap.xml": "/sitemap-index.xml",
  "/author-sitemap.xml": "/sitemap-index.xml",
  "/video-sitemap.xml": "/sitemap-index.xml",
  "/local-sitemap.xml": "/sitemap-index.xml",
  "/locations.kml": "/sitemap-index.xml",
  "/main-sitemap.xsl": "/sitemap-index.xml",

  // Legacy WordPress Font Assets
  "/wp-content/uploads/2024/10/IRANSansXFaNum-Regular.woff2":
    "/fonts/rtl.woff2",

  // Tool legacy slugs
  "/en/tools/seo-title-analyzer": "/en/tools/headline-analyzer/",
  "/fa/tools/seo-title-analyzer": "/fa/tools/headline-analyzer/",
  "/ar/tools/seo-title-analyzer": "/ar/tools/headline-analyzer/",
  "/en/tools/seo-title-checker": "/en/tools/headline-analyzer/",
  "/fa/tools/seo-title-checker": "/fa/tools/headline-analyzer/",
  "/ar/tools/seo-title-checker": "/ar/tools/headline-analyzer/",
  "/en/tools/serp-preview": "/en/tools/headline-analyzer/",
  "/fa/tools/serp-preview": "/fa/tools/headline-analyzer/",
  "/ar/tools/serp-preview": "/ar/tools/headline-analyzer/",
  "/en/tools/serp-preview/": "/en/tools/headline-analyzer/",
  "/fa/tools/serp-preview/": "/fa/tools/headline-analyzer/",
  "/ar/tools/serp-preview/": "/ar/tools/headline-analyzer/",
  "/en/tools/meta-tag-generator": "/en/tools/meta-generator/",
  "/fa/tools/meta-tag-generator": "/fa/tools/meta-generator/",
  "/ar/tools/meta-tag-generator": "/ar/tools/meta-generator/",

  // Services
  "/en/services/modern-web-development": "/en/services/web-development/",
  "/fa/services/modern-web-development": "/fa/services/web-development/",
  "/ar/services/modern-web-development": "/ar/services/web-development/",
  "/en/local-seo-services": "/en/services/seo/",
  "/en/local-seo": "/en/services/seo/",
  "/fa/local-seo": "/fa/services/seo/",
  "/ar/local-seo": "/ar/services/seo/",
  "/en/seo-services": "/en/services/seo/",
  "/ar/seo-services": "/ar/services/seo/",
  "/fa/web-design": "/fa/services/web-design/",
  "/fa/web-development-services": "/fa/services/web-development/",
  "/ar/web-development-services": "/ar/services/web-development/",

  // Service Areas
  "/en/dubai": "/en/service-areas/dubai/",
  "/ar/dubai": "/ar/service-areas/dubai/",

  // Portfolio
  "/en/case-studies": "/en/portfolio/",
  "/en/portfolio/1": "/en/portfolio/samake-alpha/",
  "/ar/portfolio/1": "/ar/portfolio/samake-alpha/",
  "/en/portfolio/2": "/en/portfolio/samake-bartar/",
  "/ar/portfolio/2": "/ar/portfolio/samake-bartar/",
  "/ar/portfolio/4": "/ar/portfolio/zeytoun-masoud/",
  "/en/portfolio/5": "/en/portfolio/ramzarz-negaran/",
  "/ar/portfolio/5": "/ar/portfolio/ramzarz-negaran/",
  "/fa/portfolio/7": "/fa/portfolio/4-seasons-carpet-clean/",
  "/ar/portfolio/7": "/ar/portfolio/4-seasons-carpet-clean/",
  "/en/portfolio/10": "/en/portfolio/samake-alpha/",
  "/ar/portfolio/10": "/ar/portfolio/samake-alpha/",

  // Blog 2025 legacy slugs
  "/en/blog/seo-best-practices-2025": "/en/blog/seo-best-practices/",
  "/fa/blog/seo-best-practices-2025": "/fa/blog/seo-best-practices/",
  "/ar/blog/seo-best-practices-2025": "/ar/blog/seo-best-practices/",
  "/en/blog/best-seo-tools-2025": "/en/blog/best-seo-tools/",
  "/fa/blog/best-seo-tools-2025": "/fa/blog/best-seo-tools/",
  "/ar/blog/best-seo-tools-2025": "/ar/blog/best-seo-tools/",
  "/en/blog/mobile-first-design-2025":
    "/en/blog/mobile-first-web-design-guide-2026/",
  "/fa/blog/mobile-first-design-2025":
    "/fa/blog/mobile-first-web-design-guide-2026/",
  "/ar/blog/mobile-first-design-2025":
    "/ar/blog/mobile-first-web-design-guide-2026/",
  "/en/blog/web-design-trends-2025": "/en/blog/modern-ui-ux-trends/",
  "/fa/blog/web-design-trends-2025": "/fa/blog/modern-ui-ux-trends/",
  "/ar/blog/web-design-trends-2025": "/ar/blog/modern-ui-ux-trends/",

  // how-to-write-clickable-headlines merged into seo-title-optimization-guide-2026
  // (same "how to write titles" intent, 12 imp vs 24) to stop the two posts
  // cannibalizing the same query cluster. Trailing slash keeps it a single hop.
  "/en/blog/how-to-write-clickable-headlines":
    "/en/blog/seo-title-optimization-guide-2026/",
  "/fa/blog/how-to-write-clickable-headlines":
    "/fa/blog/seo-title-optimization-guide-2026/",
  "/ar/blog/how-to-write-clickable-headlines":
    "/ar/blog/seo-title-optimization-guide-2026/",

  // Legacy unversioned seo-title-optimization-guide redirects directly to headline-analyzer tool
  "/en/blog/seo-title-optimization-guide": "/en/tools/headline-analyzer/",
  "/fa/blog/seo-title-optimization-guide": "/fa/tools/headline-analyzer/",
  "/ar/blog/seo-title-optimization-guide": "/ar/tools/headline-analyzer/",

  // Dec 31 dead-weight consolidation (301 single-hop to canonical winners)
  "/en/blog/how-much-does-a-website-cost-2026":
    "/en/blog/website-development-costs/",
  "/fa/blog/how-much-does-a-website-cost-2026":
    "/fa/blog/website-development-costs/",
  "/ar/blog/how-much-does-a-website-cost-2026":
    "/ar/blog/website-development-costs/",
  "/en/blog/website-development-cost-guide-2026":
    "/en/blog/website-development-costs/",
  "/fa/blog/website-development-cost-guide-2026":
    "/fa/blog/website-development-costs/",
  "/ar/blog/website-development-cost-guide-2026":
    "/ar/blog/website-development-costs/",
  "/en/blog/website-development-cost-calculator-guide-2026":
    "/en/tools/cost-calculator/",
  "/fa/blog/website-development-cost-calculator-guide-2026":
    "/fa/tools/cost-calculator/",
  "/ar/blog/website-development-cost-calculator-guide-2026":
    "/ar/tools/cost-calculator/",
  "/en/blog/wordpress-vs-custom-development":
    "/en/blog/wordpress-vs-custom-development-guide-2026/",
  "/fa/blog/wordpress-vs-custom-development":
    "/fa/blog/wordpress-vs-custom-development-guide-2026/",
  "/ar/blog/wordpress-vs-custom-development":
    "/ar/blog/wordpress-vs-custom-development-guide-2026/",
  "/en/blog/mobile-first-design":
    "/en/blog/mobile-first-web-design-guide-2026/",
  "/fa/blog/mobile-first-design":
    "/fa/blog/mobile-first-web-design-guide-2026/",
  "/ar/blog/mobile-first-design":
    "/ar/blog/mobile-first-web-design-guide-2026/",
  "/en/blog/digital-marketing-strategies":
    "/en/blog/digital-marketing-roi-guide-2026/",
  "/fa/blog/digital-marketing-strategies":
    "/fa/blog/digital-marketing-roi-guide-2026/",
  "/ar/blog/digital-marketing-strategies":
    "/ar/blog/digital-marketing-roi-guide-2026/",
  "/en/tools/glassmorphism-generator": "/en/tools/",
  "/fa/tools/glassmorphism-generator": "/fa/tools/",
  "/ar/tools/glassmorphism-generator": "/ar/tools/",
  "/en/tools/json-formatter": "/en/tools/schema-generator/",
  "/fa/tools/json-formatter": "/fa/tools/schema-generator/",
  "/ar/tools/json-formatter": "/ar/tools/schema-generator/",
  "/en/service-areas/abu-dhabi": "/en/service-areas/dubai/",
  "/fa/service-areas/abu-dhabi": "/fa/service-areas/dubai/",
  "/ar/service-areas/abu-dhabi": "/ar/service-areas/dubai/",
  // Dec 31 Wave 2 consolidation (301 single-hop to canonical services & tools)
  "/en/blog/seo-services-pricing-guide-2026": "/en/services/seo/",
  "/fa/blog/seo-services-pricing-guide-2026": "/fa/services/seo/",
  "/ar/blog/seo-services-pricing-guide-2026": "/ar/services/seo/",
  "/en/blog/website-maintenance-security-guide-2026":
    "/en/services/website-maintenance/",
  "/fa/blog/website-maintenance-security-guide-2026":
    "/fa/services/website-maintenance/",
  "/ar/blog/website-maintenance-security-guide-2026":
    "/ar/services/website-maintenance/",
  "/en/blog/local-seo-services-guide-2026": "/en/services/local-seo/",
  "/fa/blog/local-seo-services-guide-2026": "/fa/services/local-seo/",
  "/ar/blog/local-seo-services-guide-2026": "/ar/services/local-seo/",
  "/en/tools/robots-generator": "/en/tools/schema-generator/",
  "/fa/tools/robots-generator": "/fa/tools/schema-generator/",
  "/ar/tools/robots-generator": "/ar/tools/schema-generator/",
  "/en/tools/color-contrast-checker": "/en/services/ui-ux-audit/",
  "/fa/tools/color-contrast-checker": "/fa/services/ui-ux-audit/",
  "/ar/tools/color-contrast-checker": "/ar/services/ui-ux-audit/",
  // Jan 1 2027 consolidation (301 single-hop)
  "/en/tools/paa-scraper": "/en/tools/faq-generator/",
  "/fa/tools/paa-scraper": "/fa/tools/faq-generator/",
  "/ar/tools/paa-scraper": "/ar/tools/faq-generator/",
  "/en/blog/web-design-trends": "/en/blog/modern-ui-ux-trends/",
  "/fa/blog/web-design-trends": "/fa/blog/modern-ui-ux-trends/",
  "/ar/blog/web-design-trends": "/ar/blog/modern-ui-ux-trends/",
  "/en/blog/free-seo-developer-tools-guide-2026": "/en/blog/best-seo-tools/",
  "/fa/blog/free-seo-developer-tools-guide-2026": "/fa/blog/best-seo-tools/",
  "/ar/blog/free-seo-developer-tools-guide-2026": "/ar/blog/best-seo-tools/",
  "/en/blog/best-title-tag-checker-tools-2026": "/en/tools/headline-analyzer/",
  "/fa/blog/best-title-tag-checker-tools-2026": "/fa/tools/headline-analyzer/",
  "/ar/blog/best-title-tag-checker-tools-2026": "/ar/tools/headline-analyzer/",
  "/en/blog/wordpress-website-cost-guide-2026": "/en/blog/website-development-costs/",
  "/fa/blog/wordpress-website-cost-guide-2026": "/fa/blog/website-development-costs/",
  "/ar/blog/wordpress-website-cost-guide-2026": "/ar/blog/website-development-costs/",
  "/en/tools/social-media-preview": "/en/tools/headline-analyzer/",
  "/fa/tools/social-media-preview": "/fa/tools/headline-analyzer/",
  "/ar/tools/social-media-preview": "/ar/tools/headline-analyzer/",
};

// Retired off-topic utility tools that return 410 Gone so search engines
// de-index them rapidly without soft-404 redirect signals.
export const GONE_PATHS = new Set<string>([
  "/en/tools/base64-encoder",
  "/fa/tools/base64-encoder",
  "/ar/tools/base64-encoder",
  "/en/tools/box-shadow-generator",
  "/fa/tools/box-shadow-generator",
  "/ar/tools/box-shadow-generator",
  "/en/tools/css-gradient-generator",
  "/fa/tools/css-gradient-generator",
  "/ar/tools/css-gradient-generator",
  "/en/tools/lorem-generator",
  "/fa/tools/lorem-generator",
  "/ar/tools/lorem-generator",
  "/en/tools/qr-generator",
  "/fa/tools/qr-generator",
  "/ar/tools/qr-generator",
  "/en/tools/slug-generator",
  "/fa/tools/slug-generator",
  "/ar/tools/slug-generator",
]);

// ---------------------------------------------------------------------------
// acceptmarkdown.com RFC 9110 content negotiation helpers
// ---------------------------------------------------------------------------
type AcceptEntry = { type: string; q: number; specificity: number };

function parseAccept(header: string): AcceptEntry[] {
  return header
    .split(",")
    .map((raw) => {
      const parts = raw
        .trim()
        .split(";")
        .map((s) => s.trim());
      const type = parts[0]?.toLowerCase();
      if (!type) return null;
      let q = 1;
      for (const param of parts.slice(1)) {
        const [name, value] = param.split("=").map((s) => s.trim());
        if (name === "q") {
          const parsed = Number(value);
          if (!Number.isNaN(parsed)) q = Math.max(0, Math.min(1, parsed));
        }
      }
      const specificity = type === "*/*" ? 0 : type.endsWith("/*") ? 1 : 2;
      return { type, q, specificity };
    })
    .filter((e): e is AcceptEntry => e !== null);
}

function matches(entry: AcceptEntry, candidate: string): boolean {
  if (entry.type === "*/*") return true;
  if (entry.type.endsWith("/*"))
    return candidate.startsWith(entry.type.slice(0, -1));
  return entry.type === candidate;
}

function preferredType(
  header: string | null,
  produces: string[],
): string | null {
  if (!header) return produces[0] ?? null;
  const entries = parseAccept(header);
  if (entries.length === 0) return produces[0] ?? null;

  let bestType: string | null = null;
  let bestQ = -1;
  let bestPosition = Infinity;

  for (const candidate of produces) {
    let matched: AcceptEntry | null = null;
    let matchedPosition = Infinity;
    for (let idx = 0; idx < entries.length; idx++) {
      const e = entries[idx];
      if (!matches(e, candidate)) continue;
      if (
        matched === null ||
        e.specificity > matched.specificity ||
        (e.specificity === matched.specificity && idx < matchedPosition)
      ) {
        matched = e;
        matchedPosition = idx;
      }
    }
    if (matched === null) continue;
    const matchedQ: number = matched.q;
    if (matchedQ <= 0) continue; // explicit rejection

    if (
      matchedQ > bestQ ||
      (matchedQ === bestQ && matchedPosition < bestPosition)
    ) {
      bestQ = matchedQ;
      bestPosition = matchedPosition;
      bestType = candidate;
    }
  }

  return bestType;
}

function appendVaryAccept(headers: Headers): void {
  const existing = headers.get("vary");
  if (!existing) {
    headers.set("Vary", "Accept");
    return;
  }
  const tokens = existing.split(",").map((s) => s.trim().toLowerCase());
  if (!tokens.includes("accept")) {
    headers.set("Vary", `${existing}, Accept`);
  }
}

function markdownPath(pathname: string): string {
  const clean = pathname.replace(/\/$/, "") || "/";
  if (clean === "/") return "/index.md";
  return `${clean}/index.md`;
}

/** Inverse of markdownPath(): the HTML document a `.md` sibling represents.
 *  `/en/contact/index.md` -> `/en/contact/`, `/en/contact.md` -> `/en/contact/`,
 *  `/index.md` -> `/`. */
function htmlPathFor(mdPathname: string): string {
  if (mdPathname.endsWith("/index.md"))
    return `${mdPathname.slice(0, -"/index.md".length)}/`;
  const noExt = mdPathname.endsWith(".md")
    ? mdPathname.slice(0, -3)
    : mdPathname;
  return noExt.endsWith("/") ? noExt : `${noExt}/`;
}

const MARKDOWN_404_BODY = `# Page Not Found

The requested WebABC resource does not exist or has moved. Use the following machine-readable and directory indexes to recover:

- Return to the English homepage: https://webabc.ir/en/
- Read the machine-readable site guide: https://webabc.ir/llms.txt
- Browse the full LLM corpus: https://webabc.ir/llms-full.txt
- Browse the XML sitemap index: https://webabc.ir/sitemap-index.xml
- Explore core web design & SEO services: https://webabc.ir/en/services/
- Try developer & SEO interactive tools: https://webabc.ir/en/tools/
- Review client case studies & portfolio: https://webabc.ir/en/portfolio/
- Read our latest technical insights: https://webabc.ir/en/blog/
- Contact our team for consultation: https://webabc.ir/en/contact/

Available representations:
- Request \`Accept: text/markdown\` on any page to receive structured Markdown.
- Request \`Accept: text/html\` to receive full interactive web pages.
`;

const PHONE_PATTERN = /^[+\d][\d\s().-]{4,29}$/;

function withSecurityHeaders(headers: Headers): Headers {
  if (!headers.has("X-Content-Type-Options")) {
    headers.set("X-Content-Type-Options", "nosniff");
  }
  if (!headers.has("X-Frame-Options")) {
    headers.set("X-Frame-Options", "DENY");
  }
  if (!headers.has("Referrer-Policy")) {
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  }
  return headers;
}

function isAllowedOrigin(request: Request, requestOrigin: string): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  if (origin === requestOrigin || origin === `https://${CANONICAL_HOST}`) {
    return true;
  }
  try {
    const parsed = new URL(origin);
    return parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  const json = (body: unknown, status = 200) => {
    const headers = withSecurityHeaders(
      new Headers({
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      }),
    );
    return new Response(JSON.stringify(body), { status, headers });
  };

  const requestOrigin = new URL(request.url).origin;
  if (!isAllowedOrigin(request, requestOrigin)) {
    return json({ error: "Forbidden origin", code: "forbidden_origin" }, 403);
  }

  let payload: {
    name?: unknown;
    email?: unknown;
    phone?: unknown;
    message?: unknown;
    token?: unknown;
    company?: unknown; // honeypot — bots fill it, humans don't
  };
  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return json({ error: "Invalid request body", code: "invalid_input" }, 400);
  }

  // Silent success for bots so they can't probe the endpoint.
  if (typeof payload.company === "string" && payload.company.trim() !== "") {
    return json({ success: true });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";
  const token = typeof payload.token === "string" ? payload.token.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return json({ error: "Invalid name", code: "invalid_name" }, 400);
  }
  // Either email or phone must be provided.
  if (!email && !phone) {
    return json(
      { error: "Either email or phone is required", code: "invalid_contact" },
      400,
    );
  }
  if (
    email &&
    (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  ) {
    return json({ error: "Invalid email", code: "invalid_email" }, 400);
  }
  if (phone && !PHONE_PATTERN.test(phone)) {
    return json({ error: "Invalid phone", code: "invalid_phone" }, 400);
  }
  if (message.length < 10 || message.length > 5000) {
    return json({ error: "Invalid message", code: "invalid_message" }, 400);
  }

  if (!env.RESEND_API_KEY) {
    return json(
      { error: "Missing API Key", code: "server_misconfigured" },
      500,
    );
  }

  // Verify Turnstile whenever a secret is configured (production). Without a
  // secret (local dev / unit tests), verification is skipped.
  if (env.TURNSTILE_SECRET_KEY) {
    if (!token) {
      return json({ error: "Invalid Captcha", code: "invalid_captcha" }, 403);
    }
    try {
      const turnstileResult = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            secret: env.TURNSTILE_SECRET_KEY,
            response: token,
          }),
          signal: AbortSignal.timeout(5000),
        },
      );
      if (!turnstileResult.ok) {
        console.error(
          JSON.stringify({
            event: "contact_turnstile_http_error",
            status: turnstileResult.status,
          }),
        );
        return json({ error: "Invalid Captcha", code: "invalid_captcha" }, 403);
      }
      const outcome = (await turnstileResult.json()) as { success?: boolean };
      if (!outcome.success) {
        return json({ error: "Invalid Captcha", code: "invalid_captcha" }, 403);
      }
    } catch (err) {
      console.error(
        JSON.stringify({
          event: "contact_turnstile_exception",
          name: err instanceof Error ? err.name : "UnknownError",
        }),
      );
      return json({ error: "Invalid Captcha", code: "invalid_captcha" }, 403);
    }
  }

  try {
    const resend = new Resend(env.RESEND_API_KEY);
    const esc = (v: string) =>
      v.replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c]!,
      );
    const cleanHeader = (v: string) => v.replace(/[\r\n]+/g, " ").trim();
    const subjectName = cleanHeader(name) || "Website Visitor";
    const subjectPhone = cleanHeader(phone);
    const safeName = esc(name) || "Website Visitor";
    const safePhone = esc(phone);
    const safeEmail = esc(email);
    const safeMessage = esc(message);
    const { data, error } = await resend.emails.send({
      from: env.CONTACT_EMAIL_FROM || "WebABC <noreply@webabc.ir>",
      to: env.CONTACT_EMAIL_TO || "alibakhtiari.dev@gmail.com",
      replyTo: email || undefined,
      subject: `New Inquiry from ${subjectName}${subjectPhone ? ` (${subjectPhone})` : ""}`,
      html: `<p><strong>Name:</strong> ${safeName}</p>${safePhone ? `<p><strong>Phone:</strong> <a href="tel:${safePhone}">${safePhone}</a></p>` : ""}<p><strong>Email:</strong> ${safeEmail ? `<a href="mailto:${safeEmail}">${safeEmail}</a>` : "Not provided"}</p><p><strong>Message:</strong><br/>${safeMessage || "N/A"}</p>`,
    });

    // Resend can resolve the request with an error instead of throwing.
    if (error || !data?.id) {
      console.error(
        JSON.stringify({
          event: "contact_resend_error",
          code: error?.name || "missing_id",
        }),
      );
      return json({ error: "Failed to send email", code: "send_failed" }, 502);
    }
    return json({ success: true });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: "contact_resend_exception",
        name: err instanceof Error ? err.name : "UnknownError",
      }),
    );
    return json({ error: "Failed to send email", code: "send_failed" }, 502);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1. www -> non-www
    if (url.hostname.startsWith("www.")) {
      url.hostname = url.hostname.replace("www.", "");
      return Response.redirect(url.toString(), 301);
    }

    // 2. Contact form backend
    if (url.pathname === "/api/contact" && request.method === "POST") {
      return handleContact(request, env);
    }

    // 2a. Legacy & Canonical Redirects (single 301 hop).
    // Must run BEFORE trailing-slash normalization below, so that both barePath
    // and slashed paths are redirected in a single hop and never return 404.
    const barePath =
      url.pathname.length > 1 && url.pathname.endsWith("/")
        ? url.pathname.slice(0, -1)
        : url.pathname;
    if (GONE_PATHS.has(barePath)) {
      const headers = withSecurityHeaders(
        new Headers({
          "Content-Type": "text/plain; charset=utf-8",
          "X-Robots-Tag": "noindex, nofollow",
          "Cache-Control": "public, max-age=86400",
        }),
      );
      return new Response(
        "410 Gone\n\nThis retired utility tool has been permanently removed. Explore active WebABC SEO tools at https://webabc.ir/en/tools/\n",
        { status: 410, statusText: "Gone", headers },
      );
    }
    const redirectTarget =
      STATIC_REDIRECTS[barePath] || STATIC_REDIRECTS[url.pathname];
    if (redirectTarget) {
      return Response.redirect(
        `${url.origin}${redirectTarget}${url.search}`,
        301,
      );
    }
    // Canonical tool URL without slash -> slashed, same single hop.
    if (/^\/(en|fa|ar)\/tools\/headline-analyzer$/.test(url.pathname)) {
      url.pathname += "/";
      return Response.redirect(url.toString(), 301);
    }

    // 2b. Trailing-slash normalization — permanent redirect for valid routes.
    // Only redirect if the path actually exists as a directory/page in assets.
    // Nonexistent paths must return 404 directly, never a 301 redirect hop.
    const lastSegment = url.pathname.split("/").pop() || "";
    if (
      url.pathname !== "/" &&
      !url.pathname.endsWith("/") &&
      lastSegment !== "" &&
      !/\.[a-z0-9]+$/i.test(lastSegment)
    ) {
      const slashedUrl = new URL(url);
      slashedUrl.pathname += "/";
      const probe = await env.ASSETS.fetch(
        new Request(slashedUrl.toString(), { method: "HEAD" }),
      );
      if (probe.status === 200) {
        return Response.redirect(slashedUrl.toString(), 301);
      }
    }

    // 3. Root path -> geo-based locale redirect. This MUST be a 302 (temporary),
    // not 301: a permanent redirect that varies by geolocation would (a) poison
    // browser/edge caches for visitors who change regions, and (b) is what Google
    // recommends against for locale routing — the target selection varies by IP.
    if (url.pathname === "/" || url.pathname === "") {
      const country =
        (request as { cf?: { country?: string } }).cf?.country || "US";
      let targetLang = "en";
      if (PERSIAN_COUNTRIES.includes(country)) targetLang = "fa";
      else if (ARABIC_COUNTRIES.includes(country)) targetLang = "ar";
      return Response.redirect(`${url.origin}/${targetLang}/`, 302);
    }

    // 4. Static assets (.css, .js, .webp, .svg, .xml, .txt, .json, .md, etc.)
    const STATIC_EXT =
      /\.(?:css|js|mjs|map|png|jpe?g|webp|gif|svg|avif|ico|woff2?|ttf|otf|eot|xml|txt|json|pdf|mp4|webm|mp3|wav|ogg|zip|md)$/i;
    if (STATIC_EXT.test(url.pathname)) {
      const isCanonical = url.hostname === CANONICAL_HOST;
      // Guarantee /.well-known/ai-catalog.json and /.well-known/ard.json always serve
      // 200 JSON even if dotfile asset routing skips /.well-known/ in Cloudflare Workers Assets.
      if (
        url.pathname === "/.well-known/ai-catalog.json" ||
        url.pathname === "/ai-catalog.json" ||
        url.pathname === "/.well-known/ard.json"
      ) {
        let catalogRes = await env.ASSETS.fetch(request);
        if (
          catalogRes.status !== 200 &&
          url.pathname === "/.well-known/ai-catalog.json"
        ) {
          catalogRes = await env.ASSETS.fetch(
            new Request(new URL("/ai-catalog.json", url).toString(), request),
          );
        }
        const headers = new Headers(catalogRes.headers);
        headers.set("Content-Type", "application/json; charset=utf-8");
        headers.set("Content-Signal", CONTENT_SIGNAL);
        if (catalogRes.status === 200) {
          headers.set(
            "Cache-Control",
            "public, max-age=3600, stale-while-revalidate=86400",
          );
        }
        if (!isCanonical) {
          headers.set("X-Robots-Tag", "noindex, nofollow");
        }
        return new Response(catalogRes.body, {
          status: catalogRes.status,
          statusText: catalogRes.statusText,
          headers,
        });
      }
      const assetRes = await env.ASSETS.fetch(request);
      if (assetRes.status === 404 && url.pathname.endsWith(".md")) {
        const headers = withSecurityHeaders(new Headers());
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.set(
          "X-Robots-Tag",
          isCanonical ? "noindex, follow" : "noindex, nofollow",
        );
        appendVaryAccept(headers);
        return new Response(MARKDOWN_404_BODY, {
          status: 404,
          statusText: "Not Found",
          headers,
        });
      }
      // `.md` siblings are alternate representations of an HTML route, not
      // standalone documents. The site-wide `_headers` `/*` rule stamps them
      // `index, follow`, which made all 524 of them indexable duplicates of
      // their HTML twin. Noindex the `.md` URL and point it at that twin; the
      // negotiated markdown served *on the HTML URL* stays fully available and
      // is unaffected here.
      if (url.pathname.endsWith(".md")) {
        const headers = new Headers(assetRes.headers);
        headers.set(
          "X-Robots-Tag",
          isCanonical ? "noindex, follow" : "noindex, nofollow",
        );
        headers.set("Content-Signal", CONTENT_SIGNAL);
        const htmlPath = htmlPathFor(url.pathname);
        // `/404.md` maps to `/404/`, which answers 404 — never declare a 4xx
        // as canonical. Its noindex is enough to keep it out of the index.
        if (htmlPath !== "/404/") {
          const canonical = `<https://${CANONICAL_HOST}${htmlPath}>; rel="canonical"`;
          const existingLink = headers.get("link");
          headers.set(
            "Link",
            existingLink ? `${existingLink}, ${canonical}` : canonical,
          );
        }
        appendVaryAccept(headers);
        return new Response(assetRes.body, {
          status: assetRes.status,
          statusText: assetRes.statusText,
          headers,
        });
      }
      // llms.txt / llms-full.txt are fetched by AI crawlers, which crawl from
      // US datacenter IPs and follow no geo variation: this branch never
      // redirects and serves the asset verbatim. Pin an explicit UTF-8 charset
      // so Persian and Arabic (RTL, non-Latin scripts) decode correctly even if
      // the asset binding reports a bare media type.
      if (url.pathname.endsWith(".txt")) {
        const headers = new Headers(assetRes.headers);
        const ct = headers.get("content-type");
        if (!ct || !/charset=/i.test(ct)) {
          headers.set(
            "Content-Type",
            `${ct?.split(";")[0].trim() || "text/plain"}; charset=utf-8`,
          );
        }
        headers.set("Content-Signal", CONTENT_SIGNAL);
        if (assetRes.status === 200 && !headers.has("cache-control")) {
          headers.set(
            "Cache-Control",
            "public, max-age=3600, stale-while-revalidate=86400",
          );
        }
        if (!isCanonical) {
          headers.set("X-Robots-Tag", "noindex, nofollow");
        }
        return new Response(assetRes.body, {
          status: assetRes.status,
          statusText: assetRes.statusText,
          headers,
        });
      }
      if (!isCanonical) {
        const headers = new Headers(assetRes.headers);
        headers.set("X-Robots-Tag", "noindex, nofollow");
        return new Response(assetRes.body, {
          status: assetRes.status,
          statusText: assetRes.statusText,
          headers,
        });
      }
      return assetRes;
    }

    // 5. Content negotiation for HTML and Markdown pages (acceptmarkdown.com compliant)
    const acceptHeader = request.headers.get("accept");
    const chosen = preferredType(acceptHeader, ["text/html", "text/markdown"]);

    // Client explicitly rejected all available representations (e.g. q=0 on both html and markdown)
    if (chosen === null && acceptHeader) {
      const headers = withSecurityHeaders(
        new Headers({
          "Content-Type": "text/plain; charset=utf-8",
          "X-Robots-Tag": "noindex, nofollow",
        }),
      );
      appendVaryAccept(headers);
      return new Response(
        "Not Acceptable\n\nAvailable: text/html, text/markdown\n",
        {
          status: 406,
          statusText: "Not Acceptable",
          headers,
        },
      );
    }

    // Client requested text/markdown representation
    if (chosen === "text/markdown") {
      const mdPath = markdownPath(url.pathname);
      const mdUrl = new URL(mdPath, url);
      const mdReq = new Request(mdUrl.toString(), request);
      const mdRes = await env.ASSETS.fetch(mdReq);

      if (mdRes.status === 200) {
        const headers = new Headers(mdRes.headers);
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.set("Content-Signal", CONTENT_SIGNAL);
        headers.set(
          "Cache-Control",
          "public, max-age=300, stale-while-revalidate=86400",
        );
        appendVaryAccept(headers);
        if (url.hostname !== CANONICAL_HOST) {
          headers.set("X-Robots-Tag", "noindex, nofollow");
        }
        return new Response(mdRes.body, { status: 200, headers });
      }

      // If specific /index.md failed, try bare .md (e.g. /en.md)
      const bareMdPath = `${url.pathname.replace(/\/$/, "")}.md`;
      if (bareMdPath !== mdPath) {
        const bareUrl = new URL(bareMdPath, url);
        const bareRes = await env.ASSETS.fetch(
          new Request(bareUrl.toString(), request),
        );
        if (bareRes.status === 200) {
          const headers = new Headers(bareRes.headers);
          headers.set("Content-Type", "text/markdown; charset=utf-8");
          headers.set("Content-Signal", CONTENT_SIGNAL);
          appendVaryAccept(headers);
          if (url.hostname !== CANONICAL_HOST) {
            headers.set("X-Robots-Tag", "noindex, nofollow");
          }
          return new Response(bareRes.body, { status: 200, headers });
        }
      }

      // Check whether this path is a 404
      const htmlCheck = await env.ASSETS.fetch(request);
      const is404 =
        htmlCheck.status === 404 ||
        url.pathname.endsWith("/404") ||
        url.pathname.endsWith("/404/");

      if (is404) {
        const headers = withSecurityHeaders(
          new Headers({
            "Content-Type": "text/markdown; charset=utf-8",
            "X-Robots-Tag": "noindex, follow",
          }),
        );
        appendVaryAccept(headers);
        return new Response(MARKDOWN_404_BODY, {
          status: 404,
          statusText: "Not Found",
          headers,
        });
      }

      // Page exists in HTML, but no markdown sibling found.
      // If client explicitly rejects HTML, return 406 Not Acceptable.
      if (!preferredType(acceptHeader, ["text/html"])) {
        const headers = withSecurityHeaders(
          new Headers({
            "Content-Type": "text/plain; charset=utf-8",
          }),
        );
        appendVaryAccept(headers);
        return new Response(
          "Not Acceptable\n\nMarkdown sibling missing and HTML is not acceptable.\n",
          {
            status: 406,
            statusText: "Not Acceptable",
            headers,
          },
        );
      }

      // Fall back to HTML representation with Vary: Accept
      const headers = new Headers(htmlCheck.headers);
      appendVaryAccept(headers);
      if (url.hostname !== CANONICAL_HOST) {
        headers.set("X-Robots-Tag", "noindex, nofollow");
      }
      return new Response(htmlCheck.body, {
        status: htmlCheck.status,
        headers,
      });
    }

    // 6. Client requested text/html (or default wildcard)
    const isExplicit404 =
      url.pathname.endsWith("/404") || url.pathname.endsWith("/404/");
    const mdPath = markdownPath(url.pathname);
    const bareMdPath = `${url.pathname.replace(/\/$/, "")}.md`;
    const [response, mdHead, bareMdHead] = await Promise.all([
      env.ASSETS.fetch(request),
      isExplicit404
        ? Promise.resolve(null)
        : env.ASSETS.fetch(
            new Request(new URL(mdPath, url).toString(), { method: "HEAD" }),
          ),
      isExplicit404 || bareMdPath === mdPath || bareMdPath === ".md"
        ? Promise.resolve(null)
        : env.ASSETS.fetch(
            new Request(new URL(bareMdPath, url).toString(), {
              method: "HEAD",
            }),
          ),
    ]);
    const resolvedMdPath =
      mdHead && mdHead.status === 200
        ? mdPath
        : bareMdHead && bareMdHead.status === 200
          ? bareMdPath
          : null;
    const is404 = isExplicit404 || response.status === 404;

    if (is404) {
      const rawAccept = (acceptHeader || "").toLowerCase();
      const userAgent = (request.headers.get("user-agent") || "").toLowerCase();
      const isAgentOrCli =
        !rawAccept.includes("text/html") ||
        rawAccept.includes("markdown") ||
        userAgent.includes("curl") ||
        userAgent.includes("bot") ||
        userAgent.includes("agent") ||
        userAgent.includes("crawler") ||
        userAgent.includes("spider") ||
        userAgent.includes("ora");

      if (isAgentOrCli) {
        const headers = withSecurityHeaders(
          new Headers({
            "Content-Type": "text/markdown; charset=utf-8",
            "X-Robots-Tag": "noindex, follow",
          }),
        );
        appendVaryAccept(headers);
        return new Response(MARKDOWN_404_BODY, {
          status: 404,
          statusText: "Not Found",
          headers,
        });
      }

      // Browser branch. `notFoundHandling: "404-page"` in cloudflare.config.ts
      // guarantees a body for unmatched paths; without it the assets layer
      // returns 404 with content-length: 0 and real users got a blank page.
      // For locale-prefixed paths, swap in that locale's own document so /fa/
      // and /ar/ visitors get their language instead of the English root page.
      let notFound = response;
      if (response.status === 404) {
        const locale = url.pathname.match(/^\/(en|fa|ar)(?:\/|$)/)?.[1];
        if (locale) {
          try {
            const localized = await env.ASSETS.fetch(
              new Request(`${url.origin}/${locale}/404/`, {
                headers: request.headers,
              }),
            );
            if (localized.ok && localized.body) notFound = localized;
          } catch {
            // Fall back to whatever not_found_handling served.
          }
        }
      }

      const headers = new Headers(notFound.headers);
      headers.set("X-Robots-Tag", "noindex, follow");
      headers.set("Link", '</404.md>; rel="alternate"; type="text/markdown"');
      appendVaryAccept(headers);
      return new Response(notFound.body, {
        status: 404,
        statusText: "Not Found",
        headers,
      });
    }

    // Standard HTML page response: add Vary: Accept, Content-Signal, edge SWR caching, and agentic discovery links
    const headers = new Headers(response.headers);
    appendVaryAccept(headers);
    headers.set("Content-Signal", CONTENT_SIGNAL);
    if (response.status === 200) {
      headers.set(
        "Cache-Control",
        "public, max-age=300, stale-while-revalidate=86400",
      );
    }

    const isFilterParamPage =
      (url.pathname.includes("/blog/") ||
        url.pathname.includes("/portfolio/")) &&
      (url.searchParams.has("tag") ||
        url.searchParams.has("category") ||
        url.searchParams.has("q"));

    if (url.hostname !== CANONICAL_HOST) {
      headers.set("X-Robots-Tag", "noindex, nofollow");
    } else if (isFilterParamPage) {
      headers.set("X-Robots-Tag", "noindex, follow");
    }

    if (headers.get("content-type")?.includes("text/html")) {
      const links = [];
      if (resolvedMdPath) {
        links.push(`<${resolvedMdPath}>; rel="alternate"; type="text/markdown"`);
      }
      // Machine-readable discovery: advertise the canonical per-locale llms.txt
      // and the structured AI catalog so headless and API clients discover both.
      const locale = url.pathname.split("/")[1];
      links.push(
        `</${locale === "fa" || locale === "ar" ? locale : "en"}/llms.txt>; rel="describedby"`,
      );
      links.push(
        '</.well-known/ai-catalog.json>; rel="describedby"; type="application/json"',
      );
      if (links.length) {
        const linkValue = links.join(", ");
        const existingLink = headers.get("link");
        headers.set(
          "Link",
          existingLink ? `${existingLink}, ${linkValue}` : linkValue,
        );
      }
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
