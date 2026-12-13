// Offline shell for Mutoscope.
// Navigations are network-first so a new deploy's index.html (and the fresh
// hashed JS bundle it points at) is never served stale — the v8 bug was a
// cache-first HTML shell pinning a bundle hash that a later build deleted.
// Immutable hashed assets stay cache-first. Third-party embeds/thumbs: untouched.
const CACHE = "mutoscope-v9";
const SHELL = ["./", "./index.html", "./manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // embeds/thumbnails are third-party

  const isShell =
    req.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html");

  if (isShell) {
    // Network-first: always try to get the current index.html; fall back to
    // the last cached shell only when offline.
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put("./", copy));
          }
          return res;
        })
        .catch(() =>
          caches
            .match(req, { ignoreSearch: true })
            .then((hit) => hit || caches.match("./", { ignoreSearch: true }))
            .then((hit) => hit || caches.match("./index.html"))
        )
    );
    return;
  }

  // Hashed, immutable assets: cache-first, populate on first use.
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          const copy = res.clone();
          if (res.ok) caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
    )
  );
});
