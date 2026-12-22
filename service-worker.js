const CACHE_NAME = "a-vida-em-um-livro-v0.7.0";
const CACHE_PREFIX = "a-vida-em-um-livro-";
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
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") {
        return (await cache.match("./")) ?? Response.error();
      }
      return Response.error();
    }
  })());
});
