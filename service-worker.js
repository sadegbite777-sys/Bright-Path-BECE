const CACHE_NAME = "david-bright-path-bece-v17";
const APP_FILES = [
	"./",
	"./index.html",
	"./style.css",
	"./script.js",
	"./manifest.webmanifest",
	"./icon.svg",
	"./icon-192.png",
	"./icon-512.png"
];

self.addEventListener("install", (event) => {
	event.waitUntil(
		caches.open(CACHE_NAME)
			.then((cache) => cache.addAll(APP_FILES))
			.then(() => self.skipWaiting())
	);
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		caches.keys()
			.then((cacheNames) => Promise.all(
				cacheNames
					.filter((cacheName) => cacheName !== CACHE_NAME)
					.map((cacheName) => caches.delete(cacheName))
			))
			.then(() => self.clients.claim())
	);
});

self.addEventListener("fetch", (event) => {
	if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
	event.respondWith(
		caches.match(event.request).then((cachedResponse) => {
			if (cachedResponse) return cachedResponse;
			return fetch(event.request).then((networkResponse) => {
				if (networkResponse && networkResponse.ok) {
					const responseToCache = networkResponse.clone();
					caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseToCache));
				}
				return networkResponse;
			}).catch(() => {
				if (event.request.mode === "navigate") {
					return caches.match("./index.html");
				}
				return new Response("", { status: 503, statusText: "Offline" });
			});
		})
	);
});
