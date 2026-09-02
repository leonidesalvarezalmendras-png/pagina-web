const CACHE_NAME = 'sabor-express-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './instalar/manifest.json',
  './instalar/pwa.js',
  './instalar/icon-192.jpg',
  './instalar/icon-512.jpg',
  './instalar/share-icon.jpg',
  './imagen/img 1.jpeg'
];

// Instalación del Service Worker y precacheo de recursos
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Precargando recursos para modo offline...');
        return Promise.allSettled(
          ASSETS_TO_CACHE.map((url) =>
            fetch(url)
              .then((res) => {
                if (!res.ok) throw new Error(`Falló al cargar: ${url} (status: ${res.status})`);
                return cache.put(url, res);
              })
              .catch((err) => console.warn(`[SW] No se pudo cachear ${url}:`, err))
          )
        );
      })
  );
});

// Activación y limpieza de versiones antiguas de caché
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('[SW] Eliminando caché antigua:', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Estrategia de respuesta: Network First con fallback a Caché
self.addEventListener('fetch', (event) => {
  // Solo interceptar peticiones GET
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(async () => {
        const cachedResponse = await caches.match(event.request);
        if (cachedResponse) {
          return cachedResponse;
        }
        // Fallback a index.html para navegación si no hay conexión
        if (event.request.mode === 'navigate') {
          const fallback = await caches.match('./index.html') || await caches.match('./');
          if (fallback) return fallback;
        }
        return new Response('Sin conexión a Internet y recurso no disponible en caché.', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
  );
});
