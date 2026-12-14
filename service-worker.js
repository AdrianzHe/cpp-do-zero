/* CPP-EDU-01: cache exclusivo deste escopo; atualização atômica do conjunto de arquivos. */
const PREFIX = 'cpp-do-zero:' + self.registration.scope + ':';
const CACHE = PREFIX + 'edu10-passo-v1';
const FILES = ['./', './index.html', './styles.css', './app.js', './passo.js', './data.js', './practice.js', './pensar.js', './edu02-data.js', './edu02.js', './edu03-traces.js', './edu03.js', './edu07-mechanics.js', './edu07-projects.js', './edu07.js', './edu08.js', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(f => new Request(new URL(f, self.registration.scope), {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (url.pathname.startsWith('/api/') || req.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, {ignoreSearch: true});
    if (cached) return cached;
    try { return await fetch(req); }
    catch (e) {
      if (req.mode === 'navigate') return (await cache.match(new URL('./index.html', self.registration.scope))) || Response.error();
      return Response.error();
    }
  })());
});
