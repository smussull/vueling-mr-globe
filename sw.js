// Generado por build_sw.py — no editar a mano
const VERSION = 'vy-mr-d56c20a6488e';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/photos/index.json",
  "./src/arcs.js",
  "./src/audio.js",
  "./src/data.js",
  "./src/game.js",
  "./src/globe.js",
  "./src/landmarks.js",
  "./src/main.js",
  "./src/pet.js",
  "./src/plane.js",
  "./src/scan.js",
  "./src/ui.js",
  "./vendor/countries-50m.json",
  "./vendor/three.module.js",
  "./vendor/addons/loaders/GLTFLoader.js",
  "./vendor/addons/utils/BufferGeometryUtils.js",
  "./vendor/addons/webxr/XRHandMeshModel.js",
  "./vendor/addons/webxr/XRHandModelFactory.js",
  "./vendor/addons/webxr/XRHandPrimitiveModel.js",
  "./vendor/fonts/nunito-latin-ext.woff2",
  "./vendor/fonts/nunito-latin.woff2",
  "./vendor/fonts/nunito.css",
  "./vendor/hands/left.glb",
  "./vendor/hands/right.glb"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('vy-mr-') && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Con internet: siempre la última versión (y se guarda en caché).
// Sin internet (o si la red tarda > 3 s): la copia guardada en las gafas.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const fromCache = () => caches.match(e.request, { ignoreSearch: true })
    .then((hit) => hit || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
  const fromNet = fetch(e.request.url, { cache: 'no-cache' }).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
    return res;
  });
  const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 3000));
  e.respondWith(Promise.race([fromNet, timeout]).catch(fromCache));
});
