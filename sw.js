// Network first, so updates show up right away; the cache is only a fallback when offline.
// "no-cache" makes the browser ask the server every time instead of reusing its own 10-minute copy.
const CACHE = "ori-cave-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req, {cache:"no-cache"}).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
    .catch(() => caches.match(req)));
});
