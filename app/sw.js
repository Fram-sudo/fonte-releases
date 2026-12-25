/* Service worker de Fonte (écrit au build par vite.config.ts). */
const VERSION = '0d066720598d';
// Préfixe différent de l'ancienne app (servie à la racine jusqu'à la 1.0.17, caches « fonte-app-… ») : le service
// worker de transition de la racine supprime ceux-là sans toucher à ceux de /app/.
const APP_PREFIX = 'fonte-pwa-';
const APP_CACHE = APP_PREFIX + VERSION;
const IMG_CACHE = 'fonte-img-v1';
const PRECACHE = ["./","art/boss_0.webp","art/boss_1.webp","art/boss_2.webp","art/forged_off.webp","art/forged_on.webp","art/medal_bronze.webp","art/medal_gold.webp","art/medal_legendary.webp","art/medal_lock.webp","art/medal_platinum.webp","art/medal_silver.webp","art/night.webp","art/tree_base.webp","art/tree_d1.webp","art/tree_d10.webp","art/tree_d11.webp","art/tree_d12.webp","art/tree_d13.webp","art/tree_d14.webp","art/tree_d15.webp","art/tree_d16.webp","art/tree_d17.webp","art/tree_d2.webp","art/tree_d3.webp","art/tree_d4.webp","art/tree_d5.webp","art/tree_d6.webp","art/tree_d7.webp","art/tree_d8.webp","art/tree_d9.webp","art/tree_outline.webp","art/tree_star.webp","art/tuto_bench.webp","art/tuto_calf.webp","art/tuto_detail.webp","art/tuto_incline.webp","art/tuto_lateral.webp","art/tuto_legpress.webp","art/tuto_plank.webp","art/tuto_pullup.webp","art/tuto_rdl.webp","assets/card-BkHnFh6_.js","assets/index-CxT8GToJ.js","assets/index-DfE4oCQq.css","assets/stage-Bn95ou_M.js","data/exercises.json","data/nouveautes.json","fonts/hanken_bold.woff2","fonts/hanken_regular.woff2","fonts/hanken_semibold.woff2","fonts/inter_black.woff2","fonts/inter_bold.woff2","fonts/inter_extrabold.woff2","fonts/inter_medium.woff2","fonts/inter_regular.woff2","fonts/inter_semibold.woff2","fonts/rajdhani-bold.woff2","fonts/rajdhani-semibold.woff2","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","licenses-web/MIT.txt","licenses/Apache-2.0.txt","licenses/OFL-HankenGrotesk.txt","licenses/OFL-Inter.txt","licenses/OFL-Rajdhani.txt","licenses/OFL-Teko.txt","licenses/Unlicense.txt","manifest.webmanifest","sounds/rest_bell.mp3","sounds/rest_ding.mp3","sounds/rest_soft.mp3","sounds/system_ding.mp3"];
const IMG_HOST = 'raw.githubusercontent.com';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(APP_CACHE).then((cache) => cache.addAll(PRECACHE)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith(APP_PREFIX) && k !== APP_CACHE).map((k) => caches.delete(k))),
    ).then(() => self.clients.claim()),
  );
});

// L'app demande d'activer la nouvelle version quand aucune séance n'est en cours.
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Images des exercices : gardées après la première vue (et toutes si on les télécharge dans Réglages).
  if (url.hostname === IMG_HOST) {
    // Requête en mode CORS (le serveur d'images l'accepte) : la réponse est lisible, donc gardée.
    const cors = new Request(req.url, { mode: 'cors', credentials: 'omit' });
    event.respondWith(
      caches.open(IMG_CACHE).then((cache) =>
        cache.match(req.url).then((hit) => hit || fetch(cors).then((res) => {
          if (res.ok) cache.put(req.url, res.clone());
          return res;
        }, () => fetch(req))),
      ),
    );
    return;
  }
  if (url.origin !== self.location.origin) return;
  // Pages : toujours l'app gardée en cache (elle marche hors ligne ; la nouvelle version arrive par le service worker).
  if (req.mode === 'navigate') {
    event.respondWith(caches.match('./', { cacheName: APP_CACHE }).then((hit) => hit || fetch(req)));
    return;
  }
  event.respondWith(caches.match(req, { cacheName: APP_CACHE }).then((hit) => hit || fetch(req)));
});
