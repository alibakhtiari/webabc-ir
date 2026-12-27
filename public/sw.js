// WebABC Service Worker — offline caching with bounded LRU caches,
// network-first navigation with fast offline fallback, and SWR for static assets.
const VERSION = "v1.1.0";
const CACHE_PREFIX = "webabc";
const ASSET_CACHE = `${CACHE_PREFIX}-assets-${VERSION}`;
const PAGE_CACHE = `${CACHE_PREFIX}-pages-${VERSION}`;
const MAX_PAGE_ENTRIES = 40;
const MAX_ASSET_ENTRIES = 80;
const INSTALL_URLS = ["/en/", "/fa/", "/ar/", "/manifest.json"];

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > maxEntries) {
    await Promise.all(
      keys.slice(0, keys.length - maxEntries).map((k) => cache.delete(k)),
    );
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(ASSET_CACHE)
      .then((cache) => cache.addAll(INSTALL_URLS))
      .catch(() => {}),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith(CACHE_PREFIX) &&
                key !== ASSET_CACHE &&
                key !== PAGE_CACHE,
            )
            .map((key) => caches.delete(key)),
        ),
      ),
  );
  self.clients.claim();
});

function isNavigationalRequest(request) {
  return request.mode === "navigate";
}

function isPrefetchRequest(request) {
  const purpose =
    request.headers.get("Sec-Purpose") || request.headers.get("Purpose") || "";
  return purpose.includes("prefetch") || request.destination === "document";
}

function isStaticAsset(url) {
  return (
    url.origin === self.location.origin &&
    /\.(js|css|webp|avif|png|jpg|jpeg|svg|ico|woff2?|json)$/i.test(url.pathname)
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.protocol === "chrome-extension:" || url.pathname.startsWith("/api/"))
    return;

  // Navigation & document prefetches: network-first, cache only HTML responses (preserving Vary: Accept)
  if (isNavigationalRequest(request) || isPrefetchRequest(request)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const ct = response.headers.get("content-type") || "";
          if (response.ok && ct.includes("text/html")) {
            const copy = response.clone();
            event.waitUntil(
              caches
                .open(PAGE_CACHE)
                .then((cache) => cache.put(request, copy))
                .then(() => trimCache(PAGE_CACHE, MAX_PAGE_ENTRIES)),
            );
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const locale = url.pathname.match(/^\/(en|fa|ar)\//)?.[1] || "en";
          const fallback =
            (await caches.match(`/${locale}/`)) || (await caches.match("/en/"));
          if (fallback) return fallback;
          return new Response("Network error or offline", {
            status: 503,
            statusText: "Service Unavailable",
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }),
    );
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request);
        if (cached) {
          event.waitUntil(
            fetch(request)
              .then((response) => {
                if (response.ok) {
                  const copy = response.clone();
                  return caches
                    .open(ASSET_CACHE)
                    .then((cache) => cache.put(request, copy))
                    .then(() => trimCache(ASSET_CACHE, MAX_ASSET_ENTRIES));
                }
              })
              .catch(() => {}),
          );
          return cached;
        }

        try {
          const response = await fetch(request);
          if (response.ok) {
            const copy = response.clone();
            event.waitUntil(
              caches
                .open(ASSET_CACHE)
                .then((cache) => cache.put(request, copy))
                .then(() => trimCache(ASSET_CACHE, MAX_ASSET_ENTRIES)),
            );
          }
          return response;
        } catch {
          return new Response(null, { status: 404, statusText: "Not Found" });
        }
      })(),
    );
  }
});
