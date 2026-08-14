const CACHE_NAME = "dpdf-locker-v2";

const APP_SHELL = [
  "/",
  "/index.html",
  "/manifest.webmanifest",

  "/dpdf locker logo.png",
  "/dpdf locker logo full.png",
  "/apple-touch-icon.png",
  "/favicon-32.png",
  "/favicon-16.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL);
    })
  );

  self.skipWaiting();
});


self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    })
  );

  self.clients.claim();
});


self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  // لا نتدخل في الطلبات الخارجية
  if (url.origin !== self.location.origin) {
    return;
  }

  // لا نخزن ملفات PDF التي يختارها المستخدم
  if (
    url.pathname.toLowerCase().endsWith(".pdf")
  ) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) {
        return cached;
      }

      return fetch(request)
        .then((response) => {

          if (
            !response ||
            response.status !== 200 ||
            response.type !== "basic"
          ) {
            return response;
          }

          const copy = response.clone();

          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, copy);
          });

          return response;
        })
        .catch(() => {

          if (
            request.mode === "navigate"
          ) {
            return caches.match(
              "/index.html"
            );
          }

          return new Response(
            "",
            {
              status: 503,
              statusText: "Offline"
            }
          );
        });
    })
  );
});