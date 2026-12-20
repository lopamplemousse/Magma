// Magma, par lopamplemousse. Tous droits réservés.
// Relier ses appareils avec l'identifiant et le mot de passe : ni clé, ni compte en ligne.
// Les appareils se parlent directement quand Magma est ouverte des deux côtés. Tout est chiffré avant de partir.
// Un service public de mise en relation (PeerJS) les présente l'un à l'autre ; il ne peut rien lire.
let peerP = null;
const peerLib = () => peerP ||= new Promise((ok, ko) => { if (window.Peer) return ok(); const s = document.createElement('script'); s.src = 'peerjs.min.js'; s.onload = () => ok(); s.onerror = () => { peerP = null; ko(Error('Module de liaison absent, reconnecte-toi à internet')); }; document.head.append(s); });
const idLien = async (u, p) => 'magma-' + [...new Uint8Array(await crypto.subtle.digest('SHA-256', oct('magma-lien:' + normal(u) + '\n' + p)))].slice(0, 16).map(x => x.toString(16).padStart(2, '0')).join('');
const peerOpts = () => ({ debug: 0, ...(window.MAGMA_PEER || {}) });
function ouvrePeer(id) {
  return new Promise((ok, ko) => { const P = id ? new Peer(id, peerOpts()) : new Peer(peerOpts()), t = setTimeout(() => { P.destroy(); ko(Error('Le service de mise en relation ne répond pas')); }, 15000);
    P.once('open', () => { clearTimeout(t); ok(P); }); P.once('error', e => { clearTimeout(t); P.destroy(); ko(e); }); });
}
const AUCUN = 'Aucun appareil trouvé. Sur ton autre appareil, ouvre Magma avec internet et active Relier mes appareils (Moi, Compte et sauvegarde), puis réessaie. Vérifie aussi l’identifiant et le mot de passe';
const paquet = async k => JSON.stringify({ m: 'magma1', x: await chiffre(k, { it: B.it, c: { nom: MOI.nom, mil: MOI.mil, t: MOI.t || 0 } }) });

const Lien = { P: null, hote: 0, conns: new Set(), e: 'off', msg: '', vu: 0, k: null, id: '', en: 0, t: 0, r: 0,
  c: () => LS.get(K('lien'), null), actif() { return !!this.c()?.on; },
  etat(e, m = '') { this.e = e; this.msg = m; document.dispatchEvent(new Event('sync')); },
  async demarre() {
    if (!MOI || !this.actif() || this.en || (this.P && !this.P.destroyed)) return;
    if (!navigator.onLine) return this.etat('horsligne');
    this.en = 1; if (this.e !== 'lie') this.etat('cherche');
    try {
      await peerLib(); this.k ||= await cleDe(MOI.u, MOI.p); this.id ||= await idLien(MOI.u, MOI.p);
      try { this.P = await ouvrePeer(this.id); this.hote = 1; } catch (e) { if (e.type !== 'unavailable-id') throw e; this.P = await ouvrePeer(); this.hote = 0; }
      const P = this.P;
      P.on('connection', c => this.branche(c));
      P.on('disconnected', () => { if (!P.destroyed) setTimeout(() => { try { P.reconnect(); } catch {} }, 3000); });
      P.on('error', e => { if (e.type === 'peer-unavailable') { this.repart(); } else if (/network|server-error|socket/.test(e.type || '')) { this.arrete(); this.plusTard(); } });
      if (!this.hote) this.branche(P.connect(this.id, { reliable: true }));
      this.r = 0; this.t0 = Date.now(); this.etat(this.conns.size ? 'lie' : 'seul');
    } catch (e) { this.arrete(); this.etat(navigator.onLine ? 'erreur' : 'horsligne', e.message || ''); this.plusTard(); }
    this.en = 0;
  },
  plusTard() { clearTimeout(this.rt); this.rt = setTimeout(() => this.demarre(), Math.min(300000, 15000 * 2 ** this.r++)); },
  /* l'appareil qui servait de point de rendez-vous est parti : un des autres prend sa place */
  repart() { if (this.hote) return; this.arrete(); clearTimeout(this.rt); this.rt = setTimeout(() => this.demarre(), 800 + Math.random() * 2500); },
  arrete() { for (const c of this.conns) try { c.close(); } catch {} this.conns.clear(); try { this.P?.destroy(); } catch {} this.P = null; },
  branche(c) {
    c.vu = Date.now();
    c.on('open', () => { c.vu = Date.now(); this.conns.add(c); this.etat('lie'); this.envoie(c); });
    c.on('data', d => { c.vu = Date.now(); if (d === 'bye') { c.vu = 0; return this.veille(); } if (d !== 'p') this.recoit(c, d); });
    c.on('close', () => { this.conns.delete(c); if (!this.hote) return this.repart(); this.etat(this.conns.size ? 'lie' : 'seul'); });
    c.on('error', () => {});
  },
  async envoie(c) { try { if (c.open) c.send(await paquet(this.k)); } catch {} },
  async recoit(c, d) {
    let o; try { const m = JSON.parse(d); if (m.m !== 'magma1') return; o = await dechiffre(this.k, m.x); } catch { return; } // un inconnu sans le mot de passe : ignoré
    if (o.c && o.c.t > (MOI.t || 0)) { MOI.nom = o.c.nom; MOI.mil = o.c.mil; MOI.t = o.c.t; cpSauve(); }
    const n = fusion(o.it || {}), loin = o.it || {}; this.vu = Date.now(); LS.set(K('lien'), { ...this.c(), vu: this.vu });
    if (Object.keys(B.it).some(i => !loin[i] || loin[i].u < B.it[i].u)) this.envoie(c);
    if (n && this.hote) for (const z of this.conns) if (z !== c) this.envoie(z);
    this.etat('lie');
  },
  /* un appareil fermé sans prévenir : on le remarque en moins d'une demi-minute */
  veille() { if (!this.P || this.P.destroyed) return; const n = Date.now();
    for (const c of [...this.conns]) { if (n - c.vu > 25000) { this.conns.delete(c); try { c.close(); } catch {} if (!this.hote) return this.repart(); } else try { c.send('p'); } catch {} }
    if (!this.hote && !this.conns.size && n - this.t0 > 20000) return this.repart();
    this.etat(this.conns.size ? 'lie' : 'seul'); },
  bientot() { if (!this.conns.size) return; clearTimeout(this.t); this.t = setTimeout(() => { for (const c of this.conns) this.envoie(c); }, 1500); },
  active() { LS.set(K('lien'), { on: 1 }); this.demarre(); },
  coupe() { clearTimeout(this.rt); this.arrete(); try { localStorage.removeItem(K('lien')); } catch {} this.etat('off'); },
};

/* nouvel appareil : l'identifiant et le mot de passe suffisent, si l'autre appareil a Magma ouverte */
async function recupereLien(u, p) {
  await peerLib(); const k = await cleDe(u, p), id = await idLien(u, p), P = await ouvrePeer();
  try {
    const o = await new Promise((ok, ko) => { const t = setTimeout(() => ko(Error(AUCUN)), 30000);
      P.on('error', e => { if (e.type === 'peer-unavailable') { clearTimeout(t); ko(Error(AUCUN)); } });
      const c = P.connect(id, { reliable: true });
      c.on('data', async d => { try { const m = JSON.parse(d); if (m.m !== 'magma1') return; const o = await dechiffre(k, m.x); clearTimeout(t); ok(o); } catch { clearTimeout(t); ko(Error('Identifiant ou mot de passe différent de celui de l’autre appareil')); } }); });
    const i = 'c' + Date.now().toString(36) + hasard(1296).toString(36);
    CP.l = CP.l.filter(c => normal(c.u) !== normal(u)); CP.l.push({ id: i, u, p, nom: o.c?.nom || 'toi', mil: o.c?.mil || 0, t: o.c?.t || 0 }); CP.cur = i;
    localStorage.setItem(`mg:${i}:it`, JSON.stringify(o.it || {})); localStorage.setItem(`mg:${i}:lien`, JSON.stringify({ on: 1, vu: Date.now() }));
    if (!cpSauve()) throw Error('Cet appareil refuse d’enregistrer');
  } finally { P.destroy(); }
}

if (MOI) {
  addEventListener('online', () => Lien.demarre());
  addEventListener('offline', () => { if (Lien.actif()) { Lien.arrete(); Lien.etat('horsligne'); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Lien.actif() && (!Lien.P || Lien.P.destroyed || Lien.P.disconnected)) { Lien.arrete(); Lien.demarre(); } });
  addEventListener('pagehide', () => { for (const c of Lien.conns) try { c.send('bye'); c.close(); } catch {} });
  setTimeout(() => Lien.demarre(), 1200); setInterval(() => Lien.veille(), 8000);
}
