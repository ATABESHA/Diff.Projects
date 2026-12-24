// Keeps the list and its icons available offline. Network first, so updates arrive.
const CACHE = 'mypages-v1';
const FILES = ['./', './manifest.json', './icon-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  // Other apps on this address have their own caches: only remove old ones of this app.
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mypages-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (!r.url.startsWith(self.registration.scope) && r.destination !== 'image') return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy))); }
    return res;
  }).catch(async () => (await (await caches.open(CACHE)).match(r, { ignoreSearch: true })) || Response.error()));
});
