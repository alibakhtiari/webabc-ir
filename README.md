# WebABC — High-Performance Multilingual Web & SEO Platform

A multilingual digital marketing and web development agency site built with **Astro 7**, deployed as a **Cloudflare Worker** with a static asset layer.

## 🌍 Supported Languages

- **Persian / Farsi (`fa`)** — Default locale (RTL)
- **English (`en`)** — LTR
- **Arabic (`ar`)** — RTL

## 🚀 Key Features & SEO / GEO / AEO Architecture

- **Zero-JS Static Delivery**: Astro's Islands Architecture eliminates runtime framework overhead.
- **Multilingual i18n**: Bidirectional routing and static generation across `/en`, `/fa`, `/ar`, with self-referencing canonicals and `hreflang` alternates injected by the global `<Layout />`.
- **Edge URL Normalization** (`worker.ts`): trailing-slash requests answer with a permanent `301` (instead of the assets layer's `307`), the root path `/` issues a server-side geo-based locale `302`, and legacy paths are redirected at the edge. Non-existent paths answer `404` directly rather than bouncing through a `301` first.
- **Content Negotiation**: every page serves both an HTML and a Markdown representation, selected by `Accept` and advertised via `Link: …; rel="alternate"`, with `Vary: Accept` and a `406` when neither representation is acceptable. This is what AI crawlers and LLM agents consume.
- **Locale-aware 404**: `cloudflare.config.ts` sets `notFoundHandling: "404-page"` so unmatched paths always carry a real body; `worker.ts` then swaps in `/{lang}/404/` for locale-prefixed paths, so `/fa/…` and `/ar/…` failures render in the visitor's language. Bots requesting Markdown get a compact `MARKDOWN_404_BODY` instead.
- **Semantic Schema Graph**:
  - `BlogPosting` JSON-LD with `datePublished`, `dateModified`, `wordCount`, and `inLanguage`.
  - `Organization` and `WebSite` entity nodes with `contactPoint`, `PostalAddress`, and `sameAs` authority profiles.
  - `BreadcrumbList` emitted by `Breadcrumbs.astro` (exactly 1 per page).
  - `WebApplication` schema across the tools, `Service` / `ProfessionalService` across location pages, and `FAQPage` on pages with FAQ content.
- **AI Engine Optimization (GEO/AEO)**:
  - Quotable key-takeaway callouts (`<TLDR />`) and `FAQPage` JSON-LD providing structured entity and topical question-and-answer context for AI and answer engines (ChatGPT, Perplexity, Claude, Gemini). Note: Google retired SERP FAQ rich results on 2026-05-07; FAQ schema is retained for structured semantic data and LLM knowledge graphs, not SERP snippet expansion.
  - Explicit AI crawler permissions in `public/robots.txt` (`GPTBot`, `ClaudeBot`, `PerplexityBot`, and others).
  - `public/llms.txt` as the language router plus a curated English core, with canonical per-locale indexes at `public/en/llms.txt`, `public/fa/llms.txt`, and `public/ar/llms.txt`. Each locale ships its own single-language long-context corpus (`llms-full.txt`), all regenerated on every build by `scripts/generate-llms-index.mjs` and `scripts/generate-llms-full.mjs`.
- **Edge Security Headers**: pre-configured in `public/_headers` (HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy).
- **14 free client-side SEO & agency tools**: Headline Analyzer + SERP Preview, Schema Generator, AI Bot Robots.txt Tester, Arabic & Persian SEO Normalizer, Hreflang & RTL Generator, llms.txt Generator, Speed ROI Calculator, Cost Calculator, UTM Builder, Readability Checker, Meta Generator, FAQ Generator, and more.

## 📦 Tech Stack

- **Framework**: Astro 7 (`astro@^7.5.5`, static output / SSG)
- **Integrations**: `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`, `@tailwindcss/typography`)
- **Runtime & Deployment**: Cloudflare Workers (`cf` CLI), edge worker in `worker.ts`, config in `cloudflare.config.ts`
- **Language & Tooling**: TypeScript + Bun 1.5+ built-in linter, formatter, typechecker, and test runner (`tests/worker.test.ts`)
- **Utilities**: `qrcode`, `resend` (contact form delivery), `sharp` (image pipeline, dev)

## 🛠 Development & Commands

### Prerequisites

- Bun 1.5+

### Installation

```bash
git clone https://github.com/alibakhtiari/webabc-ir.git
cd webabc-ir
bun install
bun run dev
```

Visit `http://localhost:4321` to view the site locally.

### Key Commands

- `bun run dev`: Start the local development server.
- `bun run build`: Run the full pipeline — sitemap `lastmod` + OG manifest, `llms.txt` indexes + `llms-full.txt` corpora, `astro build`, then Markdown representations.
- `bun run manifests`: Regenerate sitemap `lastmod` and the OG image manifest only.
- `bun run llms`: Regenerate the per-locale `llms.txt` indexes and all four `llms-full.txt` corpora.
- `bun run preview`: Preview the production build locally.
- `bun run deploy`: Build, then `cf deploy` to Cloudflare Workers (auto-deploys on push to `main`).
- `bun run lint`: Lint source with Bun's built-in linter (`bun lint --no-script`).
- `bun run check`: Run `astro sync` and `bun check` (types + `.astro` template diagnostics).
- `bun test`: Run tests via `bun test --pass-with-no-tests`.
- `bun run fmt` / `bun run format`: Format the repo with Bun's built-in formatter (`bun fmt --no-script`).
- `bun run fmt:check` / `bun run format:check`: Verify formatting without writing (`bun fmt --no-script --check`).
- `bun run quality`: Run formatting check, lint, type/template check, and tests.

## 🔧 Configuration

- **Alternate Links**: the global `<Layout />` injects bi-directional self-referential canonicals and `hreflang` alternate links across all 3 languages (plus `x-default`).
- **Sitemap**: generated by `@astrojs/sitemap`, then post-processed by `scripts/resolve-sitemap-lastmod.mjs`.
- **Markdown pipeline**: `scripts/generate-markdown-representations.mjs` runs after `astro build` and emits `.md` siblings next to every HTML page in `dist/`.
- **Environment**: see `.env.example` for `RESEND_API_KEY`, contact From/To addresses, and `TURNSTILE_SECRET_KEY`.

## 📝 Content Management

- **Blog**: 38 posts per locale (114 total) as MDX in `src/content/blog/{en,fa,ar}/`. Slugs are byte-identical across locales: **never rename one without mirroring all three**, or hreflang and internal links break.
- **Portfolio**: MDX collection in `src/content/portfolio/`.
- **Schema contract**: the blog frontmatter schema lives in `src/content.config.ts`; required fields are `title`, `description`, `date`, `category`, and `image`.
- **Rewrite standard**: `docs/BLOG-REWRITE-SPEC.md` is the binding contract for editing blog posts — length targets, title/description limits, answer-first formatting, and hard rules (no fabricated statistics, no invented case studies, never change `date` or the filename).
- **Service Areas & Locations**: localized dictionary files in `src/i18n/[lang]/service-areas.json`.
- **Translations**: standard JSON namespaces inside `src/i18n/[lang]/`.

## 📚 Documentation

- `docs/BLOG-REWRITE-SPEC.md` — the blog rewrite contract (read before editing any post).
- `docs/audit/README.md` — index of the full SEO / AEO / GEO audit: scorecard, findings, and the sequenced action plan.

---

Built with ❤️ by [Ali Bakhtiari](https://aliib.ir/) & WebABC Team
