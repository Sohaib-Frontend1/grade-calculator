var CACHE_NAME = "gradecalc-v3.2.0";
var ASSETS = [
  "./",
  "./index.html",
  "./styles/style.css",
  "./scripts/script.js",
  "./scripts/html2canvas.min.js",
  "./manifest.json",
  "./images/logo.png",
  "./images/icon.png",
  "./images/share.jpg",
  "./images/sun.svg",
  "./images/moon.svg",
  "./images/cog.svg",
  "./images/help.svg",
  "./images/share-from-square.svg",
  "./images/table-cells.svg",
  "./images/image.svg",
  "./images/marker.svg",
  "./images/trash-can.svg",
  "./images/lock.svg",
  "./images/close.svg",
  "./images/add.svg",
  "./images/linkedin.svg",
  "./images/facebook.svg",
  "./images/x-twitter.svg",
  "./images/telegram.svg",
  "./fonts/Tajawal-Regular.ttf",
  "./fonts/Tajawal-Bold.ttf",
  "./fonts/GIGI.TTF",
  "./fonts/Marhey-VariableFont_wght.ttf",
  "./fonts/ReemKufi-VariableFont_wght.ttf",
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(function (cache) {
        return Promise.all(
          ASSETS.map(function (a) {
            return cache.add(a).catch(function () {});
          }),
        );
      })
      .then(function () {
        return self.skipWaiting();
      }),
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (k) {
              return k !== CACHE_NAME;
            })
            .map(function (k) {
              return caches.delete(k);
            }),
        );
      })
      .then(function () {
        return self.clients.claim();
      }),
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request)
        .then(function (res) {
          if (
            res &&
            res.ok &&
            e.request.url.indexOf(self.location.origin) === 0
          ) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (c) {
              c.put(e.request, copy);
            });
          }
          return res;
        })
        .catch(function () {
          return caches.match("./index.html");
        });
    }),
  );
});
