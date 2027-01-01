const C = 'journal-v14';
const FILES = ['./', './index.html', './manifest.json', './icon-180.png'];
self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own cache, so a new version never stores an old screen.
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))));
  self.clients.claim();
});
// The screen itself: fetch the latest when online (waiting at most 3 seconds), else show the saved copy.
// Icons and fonts: show the saved copy at once, refresh it in the background for next time.
// Calls to the Journal API always go to the network.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || /(^|\.)google\.com$|googleusercontent\.com$/.test(u.hostname)) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(caches.open(C).then(c => {
      const net = fetch(e.request, { cache: 'no-store' }).then(r => { if (r && r.ok) c.put(e.request, r.clone()); return r; });
      const late = new Promise(res => setTimeout(res, 3000)).then(() => c.match(e.request));
      return Promise.race([net.catch(() => c.match(e.request)), late.then(hit => hit || net)])
        .then(r => r || c.match('./index.html'));
    }));
    return;
  }
  e.respondWith(caches.open(C).then(c => c.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  })));
});
