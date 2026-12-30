const CACHE_NAME = "lingoflow-v7";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./icon.svg",
  "./data/curriculum.js",
  "./js/audio.js",
  "./js/srs.js",
  "./js/app.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-First: 僅在 response.ok 時寫入快取（await cache.put），離線 navigation 回退至 index.html
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const req = event.request;
  event.respondWith(
    (async () => {
      try {
        const networkRes = await fetch(req);
        if (networkRes && networkRes.ok && req.url.startsWith(self.location.origin)) {
          try {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(req, networkRes.clone());
          } catch {}
        }
        return networkRes;
      } catch {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === "navigate") {
          const fallback = await caches.match("./index.html");
          if (fallback) return fallback;
        }
        return new Response("Offline", { status: 503, statusText: "Service Unavailable" });
      }
    })()
  );
});
