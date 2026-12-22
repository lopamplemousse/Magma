// Garde l'application sur l'appareil : elle s'ouvre sans réseau. Augmenter V à chaque nouvelle version, ici et dans maj.js.
const V = 'magma-31', F = ['./', 'index.html', 'compte.js', 'sports.js', 'data-perso.js', 'data-muscu.js', 'data-course.js', 'data-cross.js', 'materiel.js', 'data-mouv.js', 'data-plus.js', 'data-wods.js', 'data-seances.js', 'data-prog.js', 'corps.js', 'dessins.js', 'machines.js', 'recup.js', 'sync.js', 'lien.js', 'peerjs.min.js', 'fiches.js', 'mouv-dessins.js', 'data-methodes.js', 'data-calis.js', 'data-combat.js', 'core.js', 'chrono.js', 'installer.js', 'montre.js', 'ui.js', 'accueil.js', 'pip.js', 'nutri.js', 'sante.js', 'aide.js', 'encyclo1.js', 'encyclo2.js', 'encyclo3.js', 'encyclo4.js', 'encyclo5.js', 'encyclo6.js', 'encyclo7.js', 'encyclo8.js', 'encyclo9.js', 'encyclo10.js', 'encyclo11.js', 'encyclo12.js', 'encyclo13.js', 'encyclo14.js', 'encyclo15.js', 'encyclo16.js', 'encyclo17.js', 'encyclo18.js', 'encyclo19.js', 'encyclo20.js', 'encyclo21.js', 'encyclo22.js', 'encyclo23.js', 'encyclo24.js', 'encyclo25.js', 'encyclo26.js', 'encyclo27.js', 'encyclo28.js', 'encyclo29.js', 'encyclo30.js', 'encyclo31.js', 'encyclo32.js', 'encyclo33.js', 'encyclo34.js', 'encyclo35.js', 'encyclo36.js', 'encyclo37.js', 'encyclo38.js', 'encyclo39.js', 'encyclo40.js', 'encyclo41.js', 'encyclo42.js', 'encyclo43.js', 'encyclo44.js', 'encyclo45.js', 'encyclo46.js', 'encyclo47.js', 'encyclo48.js', 'encyclo49.js', 'encyclo50.js', 'encyclo51.js', 'encyclo52.js', 'sports2.js', 'data-aliments.js', 'maj.js', 'manifest.json', 'icone-180.png', 'icone-192.png', 'icone-512.png', 'vue-tel.webp', 'vue-ordi.webp', 'figtree-latin-wght-normal.woff2', 'figtree-latin-ext-wght-normal.woff2'];
// Chaque fichier est demandé avec le numéro de version : jamais un mélange d'ancien et de nouveau.
const prendre = async (c, u) => { const r = await fetch(u + (u.includes('?') ? '&' : '?') + 'swv=' + V, { cache: 'reload' }); if (!r.ok) throw Error(u); await c.put(u, r); };
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => Promise.all(F.map(u => prendre(c, u).catch(x => { if (!/woff2|png|webp/.test(u)) throw x; })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const k = (await caches.keys()).filter(x => /^magma-\d+$/.test(x) && x !== V), vieux = k.some(x => +x.slice(6) < 10 || [12].includes(+x.slice(6))); await Promise.all(k.map(x => caches.delete(x))); await self.clients.claim();
  // les versions 1 à 9 ne savaient pas se recharger seules, et la 12 avait un fichier cassé : on le fait pour elles, une fois
  if (vieux) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {}); // sans attendre : sinon la page et ce script s'attendraient l'un l'autre
})()));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.searchParams.has('swv')) return;
  // ?r= : relance de secours, on va chercher la page sur le réseau
  if (e.request.mode === 'navigate' && u.searchParams.has('r')) return e.respondWith(fetch(e.request).catch(() => caches.open(V).then(c => c.match('index.html')))); // un fichier d'une autre version que celle gardée ici : on le prend sur le réseau, pour ne jamais mélanger
  const v = u.searchParams.get('v'); if (v && v !== V.slice(6)) return e.respondWith(fetch(e.request).catch(() => caches.open(V).then(c => c.match(e.request, { ignoreSearch: true }))));
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request).catch(() => caches.match('index.html')))); });

/* ---------- notifications : tout se passe sur l'appareil, rien n'est envoyé ---------- */
let plan = 0; const vus = new Set();
const montre = async m => { if (vus.has(m.id)) return; vus.add(m.id); if (vus.size > 200) vus.delete(vus.values().next().value); try { await self.registration.showNotification(m.t, { body: m.b || '', tag: m.tag || 'magma', renotify: true, icon: 'icone-192.png', badge: 'icone-192.png', vibrate: [200, 80, 200], data: { u: m.u || '' } }); } catch {} };
self.addEventListener('message', e => { const m = e.data || {};
  if (m.q === 'montre') e.waitUntil(montre(m));
  if (m.q === 'annule') plan++;
  if (m.q === 'plan') { const moi = ++plan; e.waitUntil((async () => { for (const x of m.l) { await new Promise(r => setTimeout(r, Math.max(0, x.at - Date.now()))); if (moi !== plan) return; await montre(x); } })()); } });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./index.html'))); });
