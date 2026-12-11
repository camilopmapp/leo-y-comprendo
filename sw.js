// Leo y Comprendo — trabajador de servicio: guarda la aplicación para usarla sin conexión.
const CACHE = 'leo-y-comprendo-v1.5.0';
const ARCHIVOS = ['./', 'index.html', 'styles.css', 'app.js', 'content.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'img/popayan.svg', 'img/textos/T1.svg', 'img/textos/T2.svg', 'img/textos/T3.svg', 'img/textos/T4.svg', 'img/textos/T5.svg', 'img/textos/T6.svg', 'img/textos/T7.svg', 'img/textos/T8.svg', 'audio/T1.mp3', 'audio/T2.mp3', 'audio/T3.mp3', 'audio/T4.mp3', 'audio/T5.mp3', 'audio/T6.mp3', 'audio/T7.mp3', 'audio/T8.mp3'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match('index.html'))));
});
