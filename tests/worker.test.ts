import { afterEach, describe, expect, it, mock } from "bun:test";
import worker, { STATIC_REDIRECTS } from "../worker";
import { safeJsonLd, SITE_ORIGIN } from "../src/utils/schemaIds";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function createMockAssets(
  routes: Record<
    string,
    { status: number; body?: string; contentType?: string }
  > = {},
) {
  return {
    async fetch(request: Request): Promise<Response> {
      const url = new URL(request.url);
      const hit = routes[url.pathname];
      if (!hit) {
        return new Response("Not Found", { status: 404 });
      }
      return new Response(hit.body ?? "", {
        status: hit.status,
        headers: {
          "Content-Type": hit.contentType ?? "text/html; charset=utf-8",
        },
      });
    },
  };
}

describe("safeJsonLd", () => {
  it("escapes < characters to prevent script tag breakout", () => {
    const out = safeJsonLd({ text: "</script><img src=x onerror=alert(1)>" });
    expect(out).not.toContain("<");
    expect(out).toContain("\\u003c/script>");
    expect(JSON.parse(out)).toEqual({
      text: "</script><img src=x onerror=alert(1)>",
    });
  });

  it("keeps normal JSON byte-identical to JSON.stringify", () => {
    const sample = {
      "@context": "https://schema.org",
      name: "WebABC",
      count: 17,
    };
    expect(safeJsonLd(sample)).toBe(JSON.stringify(sample));
  });
});

describe("worker contact API", () => {
  const baseUrl = `${SITE_ORIGIN}/api/contact`;

  it("rejects disallowed cross-origin requests with 403 and security headers", async () => {
    const disallowedOrigin = `${SITE_ORIGIN}:8443`;
    const req = new Request(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: disallowedOrigin,
      },
      body: JSON.stringify({
        name: "Ali",
        email: "ali@webabc.ir",
        message: "Hello from cross-origin test.",
      }),
    });

    const res = await worker.fetch(req, {
      ASSETS: createMockAssets(),
      RESEND_API_KEY: "re_test_key",
    });

    expect(res.status).toBe(403);
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("x-frame-options")).toBe("DENY");
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(await res.json()).toEqual({
      error: "Forbidden origin",
      code: "forbidden_origin",
    });
  });

  it("returns silent success when honeypot field is populated", async () => {
    const req = new Request(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Bot",
        email: "bot@webabc.ir",
        message: "Automated submission test message.",
        company: "SpamCorp",
      }),
    });

    const res = await worker.fetch(req, {
      ASSETS: createMockAssets(),
      RESEND_API_KEY: "re_test_key",
      TURNSTILE_SECRET_KEY: "ts_secret",
    });

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true });
  });

  it("rejects malformed phone numbers", async () => {
    const req = new Request(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Sara",
        phone: "not-a-phone-number!!!",
        message: "Please call me about a project.",
      }),
    });

    const res = await worker.fetch(req, {
      ASSETS: createMockAssets(),
      RESEND_API_KEY: "re_test_key",
    });

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({
      error: "Invalid phone",
      code: "invalid_phone",
    });
  });

  it("enforces Turnstile even when a phone number is provided", async () => {
    const req = new Request(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Sara",
        phone: "+98 912 581 1880",
        message: "Looking for a technical SEO consultation.",
      }),
    });

    const res = await worker.fetch(req, {
      ASSETS: createMockAssets(),
      RESEND_API_KEY: "re_test_key",
      TURNSTILE_SECRET_KEY: "ts_secret",
    });

    expect(res.status).toBe(403);
    expect(await res.json()).toEqual({
      error: "Invalid Captcha",
      code: "invalid_captcha",
    });
  });

  it("verifies Turnstile token and sends email with plain-text subject and configured sender", async () => {
    const calls: Array<{ url: string; body: Record<string, unknown> }> = [];
    globalThis.fetch = mock(
      async (input: RequestInfo | URL, init?: RequestInit) => {
        const url =
          typeof input === "string"
            ? input
            : input instanceof URL
              ? input.toString()
              : input.url;
        const body =
          typeof init?.body === "string"
            ? (JSON.parse(init.body) as Record<string, unknown>)
            : {};
        calls.push({ url, body });

        if (url.includes("turnstile/v0/siteverify")) {
          return new Response(JSON.stringify({ success: true }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
        if (url.includes("resend.com/emails")) {
          return new Response(JSON.stringify({ id: "email_123" }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
        return new Response("unexpected", { status: 500 });
      },
    ) as typeof fetch;

    const req = new Request(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: SITE_ORIGIN,
      },
      body: JSON.stringify({
        name: "O'Brien\r\nInjected",
        phone: "+98 912 581 1880",
        email: "obrien@webabc.ir",
        message: "We need an Astro migration and technical SEO audit.",
        token: "valid-token",
      }),
    });

    const res = await worker.fetch(req, {
      ASSETS: createMockAssets(),
      RESEND_API_KEY: "re_test_key",
      TURNSTILE_SECRET_KEY: "ts_secret",
      CONTACT_EMAIL_FROM: "WebABC <hello@webabc.ir>",
    });

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true });
    expect(calls.length).toBe(2);
    expect(calls[0].url).toContain("turnstile/v0/siteverify");
    expect(calls[1].url).toContain("resend.com/emails");
    expect(calls[1].body.from).toBe("WebABC <hello@webabc.ir>");
    expect(calls[1].body.subject).toBe(
      "New Inquiry from O'Brien Injected (+98 912 581 1880)",
    );
    expect(String(calls[1].body.html)).toContain("O&#39;Brien");
  });
});

describe("worker routing and content negotiation", () => {
  it("redirects www to apex in a single 301 hop", async () => {
    const wwwUrl = SITE_ORIGIN.replace("://", "://www.") + "/en/services/";
    const res = await worker.fetch(new Request(wwwUrl), {
      ASSETS: createMockAssets(),
      RESEND_API_KEY: "re_test_key",
    });

    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe(`${SITE_ORIGIN}/en/services/`);
  });

  it("redirects static legacy paths with 301", async () => {
    expect(STATIC_REDIRECTS["/en/case-studies"]).toBe("/en/portfolio/");
    const res = await worker.fetch(
      new Request(`${SITE_ORIGIN}/en/case-studies`),
      {
        ASSETS: createMockAssets(),
        RESEND_API_KEY: "re_test_key",
      },
    );

    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe(`${SITE_ORIGIN}/en/portfolio/`);
  });

  it("returns 406 with security headers when all representations are rejected", async () => {
    const res = await worker.fetch(
      new Request(`${SITE_ORIGIN}/en/`, {
        headers: { Accept: "text/html;q=0, text/markdown;q=0" },
      }),
      {
        ASSETS: createMockAssets({
          "/en/": { status: 200, body: "<html></html>" },
        }),
        RESEND_API_KEY: "re_test_key",
      },
    );

    expect(res.status).toBe(406);
    expect(res.headers.get("vary")).toContain("Accept");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
  });

  it("returns 410 Gone with noindex and security headers for retired off-topic tools", async () => {
    const res = await worker.fetch(
      new Request(`${SITE_ORIGIN}/en/tools/base64-encoder/`),
      {
        ASSETS: createMockAssets({}),
        RESEND_API_KEY: "re_test_key",
      },
    );

    expect(res.status).toBe(410);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
  });

  it("redirects consolidated blog, tool, and service-area slugs in a single 301 hop", async () => {
    const cases: Array<[string, string]> = [
      [
        "/en/blog/how-much-does-a-website-cost-2026/",
        `${SITE_ORIGIN}/en/blog/website-development-costs/`,
      ],
      [
        "/fa/blog/mobile-first-design-2025",
        `${SITE_ORIGIN}/fa/blog/mobile-first-web-design-guide-2026/`,
      ],
      [
        "/ar/service-areas/abu-dhabi/",
        `${SITE_ORIGIN}/ar/service-areas/dubai/`,
      ],
      [
        "/en/tools/json-formatter/",
        `${SITE_ORIGIN}/en/tools/schema-generator/`,
      ],
      [
        "/en/blog/seo-services-pricing-guide-2026/",
        `${SITE_ORIGIN}/en/services/seo/`,
      ],
      [
        "/fa/blog/website-maintenance-security-guide-2026/",
        `${SITE_ORIGIN}/fa/services/website-maintenance/`,
      ],
      [
        "/ar/blog/local-seo-services-guide-2026/",
        `${SITE_ORIGIN}/ar/services/local-seo/`,
      ],
      [
        "/en/tools/robots-generator/",
        `${SITE_ORIGIN}/en/tools/schema-generator/`,
      ],
      [
        "/fa/tools/color-contrast-checker/",
        `${SITE_ORIGIN}/fa/services/ui-ux-audit/`,
      ],
    ];

    for (const [path, expected] of cases) {
      const res = await worker.fetch(new Request(`${SITE_ORIGIN}${path}`), {
        ASSETS: createMockAssets({}),
        RESEND_API_KEY: "re_test_key",
      });
      expect(res.status).toBe(301);
      expect(res.headers.get("location")).toBe(expected);
    }
  });
});
