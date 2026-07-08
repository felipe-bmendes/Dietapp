const CACHE_NAME = "dietapp-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json"
];

// Instala o Service Worker
self.addEventListener("install", (event) => {

    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log("Cache criado.");
            return cache.addAll(FILES_TO_CACHE);
        })
    );

    self.skipWaiting();

});

// Ativa o Service Worker
self.addEventListener("activate", (event) => {

    event.waitUntil(

        caches.keys().then((cacheNames) => {

            return Promise.all(

                cacheNames.map((cache) => {

                    if (cache !== CACHE_NAME) {
                        return caches.delete(cache);
                    }

                })

            );

        })

    );

    self.clients.claim();

});

// Intercepta as requisições
self.addEventListener("fetch", (event) => {

    event.respondWith(

        caches.match(event.request).then((response) => {

            if (response) {
                return response;
            }

            return fetch(event.request);

        })

    );

});
