/* Cache do cardápio: fotos abrem na hora a partir da 2ª visita.
   Página e cardapio.js sempre buscam a versão nova primeiro (preços atualizados). */
const C = 'pb-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.(webp|jpg|jpeg|png|svg)$/i.test(u.pathname)) {
    // foto: entrega do cache e atualiza em segundo plano
    e.respondWith(caches.open(C).then(c => c.match(r).then(hit => {
      const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  } else {
    // página/scripts: rede primeiro, cache se estiver sem internet
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r, {ignoreSearch: true})));
  }
});
