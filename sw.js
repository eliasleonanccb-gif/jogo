// Ajudante do aplicativo. Estratégia "rede primeiro":
// com internet, sempre busca a versão mais nova do jogo (atualização automática);
// sem internet, abre a última versão guardada.
const CAIXA = 'rpg-app';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-store' })
      .then(r => { const c = r.clone(); caches.open(CAIXA).then(k => k.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./')))
  );
});
