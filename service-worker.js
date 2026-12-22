const CACHE_NAME = "a-vida-em-um-livro-beta-0.6";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./src/styles.css",
  "./src/main.js",
  "./src/core/constants.js",
  "./src/core/attributes.js",
  "./src/core/personality.js",
  "./src/core/skills.js",
  "./src/core/knowledge.js",
  "./src/core/characters.js",
  "./src/core/relationships.js",
  "./src/core/time.js",
  "./src/core/archive.js",
  "./src/core/world.js",
  "./src/core/universe.js",
  "./src/core/events.js",
  "./src/core/generation.js",
  "./src/core/state.js",
  "./src/core/storage.js",
  "./src/core/narrative.js",
  "./src/ui/render.js"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached =>
      cached || fetch(event.request).then(response => {
        if (response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
    )
  );
});
