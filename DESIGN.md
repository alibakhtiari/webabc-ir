# WebABC Design System & UI Specifications

**Repository**: `webabc-ir`
**Framework**: Astro 7 + Tailwind CSS v4 + Cloudflare Workers
**Supported Locales**: `en` (LTR), `fa` (RTL), `ar` (RTL)

## 1. Design Philosophy

WebABC is engineered for **sub-second speed, accessible WCAG 2.2 AA craftsmanship, quiet-chrome clarity, and modern Generative Engine Optimization (GEO/AEO)**:

1. **Performance as an Aesthetic**: Zero bloated client frameworks on static content, native HTML platform primitives (`<dialog closedby="any">`, `<details>`/`<summary>`, `@view-transition`), and sub-50ms edge TTFB.
2. **First-Class RTL & LTR Symmetrical Parity**: Persian and Arabic interfaces use native typography and CSS logical properties (`ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`, `text-end`) rather than directional hacks.
3. **Quiet-Chrome Restraint**: No decorative blur orbs (`blur-3xl`), pulsing status dots (`animate-pulse`), colored neon drop shadows, synthetic placeholder KPIs, or macOS traffic-light chrome. Every metric displayed in UI copy is grounded in published case studies under `src/content/portfolio/`.
4. **Structured AEO/GEO Readability**: Clean semantic HTML, definition-first `.aeo-quick-answer` capsules with full low-contrast borders (`border border-primary/20 dark:border-primary/30`), and dual-format `text/markdown` content negotiation.

## 2. Layout & Grid Standards

- **Maximum Container Width**: Standardized at `max-w-7xl` (`80rem` / `1280px`) across pages, services, tools, blog posts, and CTAs.
- **Responsive Padding**:
  - Horizontal gutters: `px-4 sm:px-6 lg:px-8`
  - Section vertical rhythm: `py-16 md:py-24`
- **Sticky-Safe Viewport Containment**:
  - `<main>` uses `overflow-x-clip` (never `overflow-x-hidden`, which breaks `position: sticky` panels across tool previews, service sidebars, and tables of contents).
  - `<body>` enforces `min-h-dvh`, and `<meta name="viewport">` includes `viewport-fit=cover` for notched mobile viewports.
- **Zero Horizontal Overflow**: Wide grids, tables, and code snippets use `overflow-x-auto` or `break-words` tested at `320px`, `390px`, `768px`, `1024px`, and `1440px`.

### Standardized Section Header Architecture

- **Alignment**: Centered (`mx-auto mb-14 max-w-4xl text-center`).
- **Eyebrow Badge**: `inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary` with a static solid dot (`h-1.5 w-1.5 rounded-full bg-primary`, no `animate-pulse`).
- **H2 Title Scale**: `mb-4 text-3xl font-extrabold tracking-tight text-balance text-gray-900 sm:text-4xl lg:text-5xl dark:text-white`, emphasizing the primary phrase with `<span class="text-primary">...</span>`.
- **Subtitle / Description**: `mx-auto max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-300`.
- **Minimum Typography Floor**: `12px` (`text-xs`) minimum across all UI labels, badges, and metadata; never use `text-[9px]` or `text-[10px]`.

## 3. Typography & Fonts

Self-hosted in `public/fonts/` with `@font-face` definitions. `Layout.astro` applies the locale font class on `<body>` so child components inherit the active script without hardcoding `font-persian` on English or Arabic pages:

| Locale             | Direction | Font Family                                 | Body Class     |
| :----------------- | :-------- | :------------------------------------------ | :------------- |
| **English (`en`)** | LTR       | `Lato`, system-ui, sans-serif               | `font-sans`    |
| **Persian (`fa`)** | RTL       | `IRANSansX`, sans-serif                     | `font-persian` |
| **Arabic (`ar`)**  | RTL       | `IBM Plex Sans Arabic`, `Cairo`, sans-serif | `font-arabic`  |

**Font Asset Upgrade Note**: `public/fonts/ltr.woff2` and `public/fonts/rtl.woff2` are currently static 400-weight subsets; replacing them with multi-weight or variable WOFF2 builds (400–800) will eliminate browser faux-bold synthesis on headings and buttons.

## 4. Color Palette & WCAG 2.2 AA Tokens

Configured in `src/styles/globals.css` (`color-scheme: light` on `:root`, `html.dark` for dark mode) and synced with `public/manifest.json`:

- **Primary Brand Color**: `#2d59c3` (`--primary: 222 63% 47%`, `6.31:1` contrast on `#ffffff`)
- **Primary Foreground**: `#ffffff` (`text-primary-foreground` whenever placed on `bg-primary`)
- **Focus Ring**: `--ring: 222 63% 47%` (`focus-visible:ring-2 focus-visible:ring-primary` required on every interactive control, never bare `outline-none`)
- **Destructive Red**: `--destructive: 0 72% 46%` (`5.6:1` AA on white)
- **Background (Light / Dark)**: `#ffffff` / `#020617` (`slate-950`)
- **Success / Conversion Emerald**: `text-emerald-700` on light surfaces (`bg-emerald-700 hover:bg-emerald-800 text-white` for WhatsApp actions, `5.13:1` AA; `dark:text-emerald-400` in dark mode)
- **Warning / Speed Amber**: `text-amber-800` on light surfaces (`dark:text-amber-400` in dark mode)
- **Muted Text Floor**: `text-gray-600` minimum on light surfaces (never `text-gray-400` for readable light-mode text; `dark:text-gray-400` is valid on dark surfaces)
- **Card Surfaces**:
  - Light mode: `bg-white` with `border-gray-200/80` and `shadow-xs`
  - Dark mode: `bg-slate-900` with `border-slate-800` and `shadow-lg`

## 5. Native Platform Components & Accessibility Guardrails

### Header, Navigation & Modals (`Navbar.astro`)

- Floating header with desktop mega-menu (`Escape` dismissible, RTL-aware `origin-top-start`) and native `<dialog closedby="any">` for both `#mobile-drawer` and `#consultation-modal` opened via `showModal()` (with progressive backdrop-click fallback and `@starting-style` transitions in `globals.css`).
- Mobile drawer links and footer/floating icon actions maintain a `44px` (`min-h-11` / `h-11 w-11`) minimum touch target.
- Form controls (`<input>`, `<textarea>`, `<select>`) use `text-base sm:text-sm` to prevent iOS Safari auto-zoom, and async submissions display an honest pending state (`aria-busy="true"`) before confirming success after `res.ok`.

### Zero-JS Disclosures (`FAQ.astro`, `TableOfContents.astro`)

- Implemented with native `<details>` and `<summary>` elements (`interpolate-size: allow-keywords` enabled in `globals.css`) while preserving Schema.org `FAQPage` / `WebPage` JSON-LD graphs intact.

### Interactive Tablists (`ServicesSection.astro`, `AiSmartAutomationSection.astro`)

- Use full WAI-ARIA `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, roving `tabindex`, and RTL-aware `ArrowLeft` / `ArrowRight` / `Home` / `End` keyboard navigation.

### Motion & Security Standards

- Explicit property transitions (`transition-colors` or `transition-[transform,color,background-color,border-color,box-shadow]`) instead of `transition-all`.
- Cross-document `@view-transition { navigation: auto; }` gated under `@media (prefers-reduced-motion: no-preference)`; smooth scroll helpers respect `prefers-reduced-motion`.
- Decorative `<svg>` icons carry `aria-hidden="true"`.
- Client-side tool scripts render user-derived output via DOM node creation (`createElement` + `textContent` + `replaceChildren`), never unescaped `.innerHTML`.
