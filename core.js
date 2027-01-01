// Magma, par lopamplemousse. Tous droits réservés.
// Moteur : stockage local, durées, charges conseillées, calendrier.
const $ = (s, r = document) => r.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const JOURS = ['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'], MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const jour = s => { const [a, m, j] = s.split('-').map(Number); return new Date(a, m - 1, j); };
const plus = (s, n) => { const d = jour(s); d.setDate(d.getDate() + n); return iso(d); };
const ecart = (a, b) => Math.round((jour(b) - jour(a)) / 864e5), auj = () => iso(new Date());
const dow = s => (jour(s).getDay() + 6) % 7, lundi = s => plus(s, -dow(s));
const dire = (s, court) => { const d = jour(s); return (court ? JOURS[dow(s)].slice(0, 3) : JOURS[dow(s)]) + ' ' + d.getDate() + ' ' + (court ? ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'][d.getMonth()] : MOIS[d.getMonth()]); };
const nb = (v, p = 1) => v == null || isNaN(v) ? '' : String(Math.round(v * 10 ** p) / 10 ** p).replace('.', ',');
const num = s => { const v = parseFloat(String(s ?? '').replace(',', '.')); return isNaN(v) ? null : v; };
const hms = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = String(s % 60).padStart(2, '0'); return h ? h + ':' + String(m).padStart(2, '0') + ':' + r : m + ':' + r; };
const lireTemps = t => { const p = String(t || '').trim().replace(/[hm' ]+/g, ':').replace(/[s"]/g, '').split(':').filter(x => x !== '').map(Number); if (!p.length || p.some(isNaN)) return null; return p.length === 1 ? p[0] * 60 : p.reduce((a, b) => a * 60 + b, 0); };
const pas = (v, i) => Math.round(Math.round(v / i) * i * 100) / 100, med = (a, b, c) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), c));
const sansAccent = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').replace(/\s+/g, ' ').trim();
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ---------- stockage : tout est écrit sur l'appareil, la synchro vient après ---------- */
const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };
const B = { it: LS.get(K('it'), {}), ok: true, ecoute: [] };
let cacheOcc = null, cacheLog = null;
const change = () => { cacheOcc = cacheLog = cachePf = null; B.ecoute.forEach(f => f()); };
function garder() { B.ok = LS.set(K('it'), B.it); }
function put(id, k, d) { const o = B.it[id]; B.it[id] = { k, d, u: Math.max(Date.now(), (o?.u || 0) + 1) }; garder(); change(); bouge(); }
function del(id) { const o = B.it[id]; if (!o) return; B.it[id] = { k: o.k, d: null, x: 1, u: Math.max(Date.now(), o.u + 1) }; garder(); change(); bouge(); }
const bouge = () => { if (typeof Sync !== 'undefined') Sync.bientot(); if (typeof Lien !== 'undefined') Lien.bientot(); };
const get = (id, d) => { const o = B.it[id]; return o && !o.x ? o.d : d; };
const tous = k => Object.entries(B.it).filter(([, o]) => o.k === k && !o.x).map(([id, o]) => ({ id, ...o.d }));
/* un élément par champ : deux appareils qui modifient des champs différents ne s'écrasent pas */
let cachePf = null;
const profil = () => cachePf ||= Object.fromEntries(tous('pf').map(o => [o.id.slice(3), o.v])), setProfil = o => { for (const k in o) if ((profil()[k] ?? null) !== (o[k] ?? null)) put('pf-' + k, 'pf', { v: o[k] }); };
const logs = () => cacheLog ||= tous('log').sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.ts || 0) - (b.ts || 0));
function fusion(loin) { // import d'une sauvegarde : le plus récent gagne, élément par élément
  let n = 0; for (const [id, r] of Object.entries(loin)) { if (!r || !r.k || !(r.u > 0)) continue; const l = B.it[id]; if (!l || r.u > l.u) { B.it[id] = r; n++; } }
  if (n) { garder(); change(); } return n;
}

/* ---------- programmes ---------- */
const NIV = ['', 'Débutant', 'Confirmé', 'Avancé'], DISC = Object.fromEntries(Object.entries(SPORTS).map(([k, v]) => [k, v.n])); DISC.autre = 'Autre sport';
const PERSOP = { id: 'perso', disc: 'mix', aussi: 'muscu', n: 'Avant le jour', by: 'Magma', own: 1, lvl: 2, days: 11, weeks: 16, goal: 'Muscu et course', d: 'Six séances de muscu le matin et cinq cardios le soir, sur seize semaines. Perdre du gras, garder le muscle, remonter la force. Les charges se règlent sur tes perfs.' };
const TOUS_P = [PERSOP, ...MUSCU, ...COURSE, ...CROSS, ...PLUS, ...MIX], CAT = TOUS_P.filter(p => !p.cache), CATI = Object.fromEntries(TOUS_P.map(p => [p.id, p])); // les programmes « cache » ne sont plus proposés mais restent lisibles
for (const p of TOUS_P) if (VILLES[p.id] && !p.alias) { p.alias = p.id === 'g-gironda6' ? 'Gironda 8×8, six jours' : p.n; p.n = VILLES[p.id]; } // un nom de ville ; les méthodes connues gardent le leur
const mesProgs = () => tous('prog').map(p => ({ ...p, disc: 'muscu', by: 'Toi', mien: 1, days: p.ses.length, weeks: p.weeks || 8, goal: p.goal || 'Personnel', lvl: p.lvl || 2, d: p.d || '', wk: () => p.ses }));
const prog = id => CATI[id] || mesProgs().find(p => p.id === id);
const mesWods = () => tous('wod').map(w => ({ ...w, mien: 1, g: 'Mes WOD' })), wod = id => WODI[id] || mesWods().find(w => w.id === id);
const repos = t => typeof t === 'number' ? t : ({ 'enchaîner': 0, '60 à 90 s': 75, '3 à 4 min': 210 })[t] ?? ((+(t.match(/(\d+) min/)?.[1] || 0)) * 60 + +(t.match(/(?:min )?(\d+)(?: s|$)/)?.[1] || 0) * (/min$/.test(t) ? 0 : 1));
const SECOND = new Set('bulg lunge stepup bbulg blunge drow kbp kbc kbr pist sbridge bcalf side ccurl kick'.split(' ')), NOMC = Object.fromEntries(Object.entries(EXOS).map(([c, x]) => [sansAccent(x[0]), c]));

/* Durée d'un exercice en secondes : exécution + repos après chaque série */
function dureeExo(e) {
  if (e.ty === 'R' && !e.max) { const n = Math.ceil(e.t / 3); return n * 11 + n * Math.min(75, repos(e.rest)); }
  const r = e.p ? e.p.reduce((a, x) => a + x[1], 0) / e.p.length : e.max ? 12 : e.r2 ? (e.r + e.r2) / 2 : e.t || e.r, w = (e.sec ? r : r * 3.3 + 6) * (SECOND.has(e.c) ? 1.9 : 1);
  return e.s * (w + repos(e.rest));
}
function duree(s) { // en minutes, échauffement compris
  let t = 0; if (s.ex?.length) { t += 360 + s.ex.reduce((a, e) => a + dureeExo(e) + (e.ss ? 10 : 35), 0); if (/squat|couche|terre|militaire|epaule/.test(sansAccent(s.ex[0].n))) t += 150; }
  if (s.et) t += lireEtapes(s.et).reduce((a, x) => a + x.s, 0);
  if (s.wod) { const w = wod(s.wod); if (w) t += (s.ex?.length ? 180 : 480) + (s.wm || w.m) * 60 * (w.t === 'ft' ? .8 : 1); }
  if (s.flow) t += s.flow.reduce((a, x) => a + x.d, 0); if (s.card) t += s.card.min * 60; return Math.round(t / 60);
}
/* Fait tenir une séance dans une durée : d'abord les petits muscles, jamais le premier mouvement */
function tenir(s, max) {
  if (!max || duree(s) <= max) return s; if (s.flow) { const z = { ...s, flow: s.flow.slice() }; while (duree(z) > max && z.flow.length > 3) z.flow.splice(z.flow[0].air != null || z.flow.at(-1).air != null ? -2 : -3, 2); z.coupe = duree(s); return z; } const z = { ...s, ex: s.ex ? s.ex.map(e => ({ ...e })) : s.ex }, X = z.ex || [], petit = e => !e.p && (PETITS.includes(EXOS[e.c]?.[4]) || ISOL.includes(e.c) || (!e.c && e !== X[0]));
  const trop = () => duree(z) > max;
  for (let i = 1; i < X.length - 1 && trop(); i++) if (petit(X[i]) && petit(X[i + 1]) && !X[i].ss && !X[i + 1].ss && repos(X[i].rest) && X[i].ty !== 'R' && X[i + 1].ty !== 'R') { X[i].ss = X[i + 1].ss = 1; X[i].rest = 0; i++; }
  for (let i = X.length - 1; i > 0 && trop(); i--) while (petit(X[i]) && X[i].s > 2 && trop()) X[i].s--;
  for (let i = X.length - 1; i > 1 && trop(); i--) if (petit(X[i]) && X.length > 3) { if (X[i].ss && X[i - 1]?.ss && !repos(X[i - 1].rest)) { X[i - 1].ss = 0; X[i - 1].rest = 60; } X.splice(i, 1); }
  for (let i = X.length - 1; i > 0 && trop(); i--) while (!X[i].p && X[i].s > 2 && trop()) X[i].s--;
  for (let i = X.length - 1; i > 1 && trop(); i--) X.splice(i, 1);
  if (z.et && !X.length && trop()) { if (/^f\d+$/.test(z.et)) z.et = 'f' + Math.max(15, max) * 60; else { let g = 20; while (g-- && trop()) { const b = z.et; z.et = z.et.replace(/(\d+)x\(/g, (m, n) => Math.max(2, n - 1) + 'x('); if (b === z.et) break; } while (trop() && /f(\d+)$/.test(z.et) && +z.et.match(/f(\d+)$/)[1] > 300) z.et = z.et.replace(/f(\d+)$/, (m, n) => 'f' + (n - 60)); } }
  const W = z.wod && wod(z.wod); if (W && trop() && W.t !== 'int') z.wm = Math.max(8, Math.floor(W.m - (duree(z) - max) / (W.t === 'ft' ? .8 : 1)));
  z.coupe = duree(s); return z;
}

/* ---------- calendrier ---------- */
function seancePerso(w, i) { // i : 0 à 6 muscu J1..J7, 10 à 14 cardio
  const W = PERSO.weeks[w - 1];
  if (i >= 10) { const d = i - 9, c = PERSO.cardio[d][w - 1], min = c.test ? 25 : /^(\d+) min/.test(c.f) ? +c.f.match(/^(\d+)/)[1] : 43; return { n: c.m, sub: c.f, card: { ...c, min, d }, disc: 'course' }; }
  const d = i + 1, s = PERSO.ses[d], k = s.wk[w - 1];
  return { n: s.n, sub: s.sub, disc: 'muscu', coach: k.c, q: PERSO.q[w - 1][i], ex: k.ex.map(e => ({ ...e, rir: e.r, r: e.t, c: NOMC[sansAccent(e.n)], max: e.ty === 'R' && e.s === 1 ? 1 : 0, restTxt: e.rest, rest: repos(e.rest) })) };
}
function seance(p, w, i) { if (p.id === 'perso') return seancePerso(w, i); const s = p.wk((w - 1) % p.weeks + 1)[i]; return s && { ...s, disc: s.et && p.disc !== 'velo' ? 'course' : p.disc }; }
const runs = () => tous('run').filter(r => prog(r.prog));
/* ---------- pauses, reports, séances manquées ---------- */
const pauses = id => tous('pause').filter(p => !p.run || p.run === id).sort((a, b) => a.a < b.a ? -1 : 1), semP = p => Math.ceil((ecart(p.a, p.b) + 1) / 7);
const glisse = (id, d) => { for (const p of pauses(id)) if (d >= p.a) { if (!p.b) return null; d = plus(d, 7 * semP(p)); } return d; }; // une pause décale tout par semaines entières
const enPause = (id, d = auj()) => pauses(id).find(p => d >= p.a && (!p.b || d <= p.b));
const version = (r, w) => (r.v || []).reduce((a, x) => x.w <= w ? x : a, r), semaines_ = r => r.sem || prog(r.prog).weeks;
const actifs = () => runs().filter(r => !(r.apres && !occurrences().some(e => e.run === r.id && e.date <= auj())) && ((!r.fin || r.fin >= auj()) && occurrences().some(e => e.run === r.id && !e.log && e.date >= auj()) || enPause(r.id) && !r.fin));
const semaineRun = r => { const e = occurrences().filter(e => e.run === r.id && !e.seul), x = e.find(e => e.date >= auj() && !e.log) || e.at(-1); return x?.w || 1; };
const manques = () => tous('rate').filter(x => ecart(x.date, auj()) < 8 && x.date <= auj());
const forme = d => manques().filter(x => !d || x.disc === d || x.m === 'malade').reduce((a, x) => Math.min(a, { malade: .9, fatigue: .95 }[x.m] || 1), 1);
function occurrences() {
  if (cacheOcc) return cacheOcc; const out = [], fait = {}; logs().forEach(l => l.ev && (fait[l.ev] = l));
  const der = {}; for (const r0 of runs().sort((a, b) => (a.apres ? 1 : 0) - (b.apres ? 1 : 0))) { const pa = r0.apres && get(r0.apres), r = pa && der[r0.apres] ? { ...r0, start: plus(pa.start, 7 * Math.ceil((ecart(pa.start, der[r0.apres]) + 1) / 7)) } : r0, p = prog(r.prog), fin = r.fin || '9999', N = semaines_(r), P = p.id === 'perso';
    for (let w = 1; w <= N; w++) { const v = version(r, w), L = P ? [0,1,2,3,4,6,10,11,12,13,14] : v.days.map((_, i) => i);
      for (const i of L) { const key = `${r.id}.${w}.${i}`, ov = get('ov-' + key), off = P ? (i >= 10 ? i - 10 : i) : v.days[i], h = ov?.h || (P ? (i >= 10 ? v.hs?.[1] || '18:00' : v.hs?.[0] || '06:00') : v.hs?.[i] || ''), l = fait[key];
        const g = l ? null : glisse(r.id, plus(r.start, (w - 1) * 7 + off)), date = l ? l.date : ov?.date || g; if (!l && (!date || date > fin || ov?.x)) continue;
        if (!der[r.id] || date > der[r.id]) der[r.id] = date; out.push({ key, date, h, run: r.id, prog: p.id, pn: p.n, w, i, lx: ov?.lx || v.lx?.[i], sans: ov?.sans, sup: ov?.sup, mini: p.mini, mx: ov?.mx || v.mins?.[i], log: l, fixe: ov?.date ? 1 : 0, ry: r.ry }); } } }
  for (const e of tous('ev')) { if (e.rep) { for (let n = 0; n < 40; n++) { const key = e.id + '~' + n, l = fait[key], ov = get('ov-' + key), d = plus(e.date, n * 7); if (!l && (ov?.x || d > (e.jusqu || '9999'))) continue; out.push({ ...e, key, ev0: e.id, date: l ? l.date : ov?.date || d, h: ov?.h || e.h, log: l, libre: 1, n: e.n }); } continue; }
    const l = fait[e.id]; out.push({ key: e.id, ...e, date: l ? l.date : e.date, log: l, libre: 1 }); }
  const vus = new Set(out.map(e => e.key)); for (const l of logs()) if (!l.ev || !vus.has(l.ev)) out.push({ key: l.id, date: l.date, h: '', log: l, seul: 1 });
  out.forEach(e => Object.assign(e, titre(e))); if (dispo().ops?.on) parOps(out);
  return cacheOcc = out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.h || '99') < (b.h || '99') ? -1 : 1);
}

/* ---------- temps libre : créneaux, heures refusées, rythme ops ---------- */
const enMin = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b; }, enH = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const moment = h => !h ? '' : h < '11:00' ? 'm' : h < '16:00' ? 'd' : 's';
const opsLe = (D, d) => D.ops?.on && d >= D.ops.a && (!D.ops.b || d <= D.ops.b) ? D.ops : null;
function libres(o, d) { // rythme ops : tout ce qui n'est pas occupé devient un créneau
  const N = o.J.length, k = ((ecart(o.j0, d) % N) + N) % N, M = new Array(1441).fill(''), pose = (a, b, t) => { for (let m = Math.max(0, a); m < Math.min(1440, b); m++) M[m] = t; };
  if (!o.J.flat().some(b => b.t === 'sommeil')) { pose(0, 360, 'sommeil'); pose(1380, 1440, 'sommeil'); }
  for (const b of o.J[(k + N - 1) % N]) if (b.b <= b.a) pose(0, enMin(b.b), b.t); for (const b of o.J[k]) pose(enMin(b.a), b.b <= b.a ? 1440 : enMin(b.b), b.t);
  const nuit = M.slice(0, 300).filter(x => x === 'quart').length >= 90, S = []; M[1440] = 'fin'; let i = 0; while (i < 1440) { if (M[i]) { i++; continue; } let j = i; while (!M[j]) j++; const av = M[i - 1], a = Math.ceil((i + ({ repas: 60, sommeil: 30 }[av] ?? (i ? 15 : 360))) / 5) * 5, fin = j - 15;
    if (fin - a >= 30 && !(M[j] === 'sommeil' && j - i < 120)) { S.push({ h: enH(a), min: Math.min(90, fin - a), l: o.l, nuit }); if (fin - a > 240) S.push({ h: enH(Math.floor((fin - 90) / 5) * 5), min: 90, l: o.l, nuit }); } i = j; }
  return S;
}
function slotsDe(d, D = dispo()) {
  const J = get('dj-' + d); if (J?.t === 'seul') return [{ h: J.h, min: J.min, l: ['salle', 'dehors', 'maison'] }];
  const o = opsLe(D, d); if (o) return libres(o, d); const R = (D.refus || []).filter(r => !r.j?.length || r.j.includes(dow(d))); if (J?.t === 'plage') R.push({ a: J.a, b: J.b });
  return D.slots[dow(d)].flatMap(s => { let L = [[enMin(s.h), enMin(s.h) + s.min]]; for (const r of R) { const Z = r.b > r.a ? [[enMin(r.a), enMin(r.b)]] : [[enMin(r.a), 1440], [0, enMin(r.b)]]; for (const [a, b] of Z) L = L.flatMap(([x, y]) => b <= x || a >= y ? [[x, y]] : [[x, a], [b, y]].filter(([p, q]) => q - p > 0)); } const g = L.sort((a, b) => b[1] - b[0] - a[1] + a[0])[0]; return g && g[1] - g[0] >= 20 ? [{ ...s, h: enH(g[0]), min: g[1] - g[0] }] : []; });
}
const memoT = new Map(), traitsDe = e => { if (e.prog === 'perso' || !e.prog) return { l: ['salle', 'dehors', 'maison'], min: 55 }; const p = prog(e.prog), k = e.prog + e.i + (p.mien ? B.it[e.prog].u : ''); if (!memoT.has(k)) memoT.set(k, traits(p, e.i)); return memoT.get(k); };
function parOps(out) { // replace chaque séance à venir dans les trous du rythme, semaine par semaine
  const D = dispo(), au = auj(), G = {}; out.filter(e => e.run && !e.mini && !e.log && !e.fixe && e.date >= au && opsLe(D, e.date)).forEach(e => (G[lundi(e.date)] ||= []).push(e));
  for (const [l, E] of Object.entries(G)) { const S = [], plein = {}; for (let n = 0; n < 7; n++) { const d = plus(l, n); if (d < au || get('off-' + d) || !opsLe(D, d)) continue; const pris = out.filter(x => x.date === d && !E.includes(x) && (x.libre || x.fixe || x.log) && x.disc !== 'note'); plein[d] = pris.length; slotsDe(d, D).forEach(s => pris.some(x => x.h && Math.abs(enMin(x.h) - enMin(s.h)) < 75) || S.push({ ...s, d })); }
    E.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.i - b.i).forEach(e => { const t = traitsDe(e), pf = D.pref?.[e.disc]; let m = null, mc = 1e9; for (const s of S) if (!s.pris) { const c = Math.abs(ecart(e.date, s.d)) * 4 + (t.l.some(x => s.l.includes(x)) ? 0 : 300) + Math.max(0, t.min - s.min) * .3 + (plein[s.d] || 0) * (D.deux ? 7 : 60) + (s.nuit && (t.dur || t.leg) ? 8 : 0) + (pf && pf !== moment(s.h) ? 9 : 0); if (c < mc) { mc = c; m = s; } }
      if (m) { m.pris = 1; plein[m.d] = (plein[m.d] || 0) + 1; Object.assign(e, { date: m.d, h: m.h, lx: t.l.find(x => m.l.includes(x)) || m.l[0], mx: Math.min(m.min, D.max || 999), nuit: m.nuit, dansOps: 1 }); } else Object.assign(e, { h: '', serre: 1 }); }); }
}
const cacheT = new Map();
function titre(e) {
  if (e.seul) return { n: e.log.n, sub: '', disc: e.log.disc };
  if (e.libre) { if (e.ref?.test) { const t = TESTS.find(t => t.id === e.ref.test); return { n: t.n, sub: 'Test', disc: t.disc }; } if (e.ref?.carte) { const s = CARTE[e.ref.carte[0]][e.ref.carte[1]]; return { n: s.n, sub: '', disc: e.ref.carte[0] }; } if (e.ref?.wod) { const w = wod(e.ref.wod); return { n: w?.n || 'WOD', sub: w ? TYPES[w.t] : '', disc: w?.g === 'Hyrox' ? 'hyrox' : 'cross' }; } if (e.ref?.prog) { const p = prog(e.ref.prog), s = p && seance(p, e.ref.w, e.ref.i); return s ? { n: s.n, sub: p.n, disc: s.disc } : { n: e.n || 'Séance', sub: '', disc: 'muscu' }; } return { n: e.n, sub: e.sub || '', disc: e.disc }; }
  const k = e.prog + '.' + e.w + '.' + e.i + (prog(e.prog).mien ? B.it[e.prog].u : ''); if (!cacheT.has(k)) { const s = seance(prog(e.prog), e.w, e.i) || { n: 'Séance' }; cacheT.set(k, { n: s.n, sub: s.sub || '', disc: s.disc || 'muscu', q: s.q }); } return cacheT.get(k);
}
function seanceDe(e) { // séance complète d'un événement du calendrier
  let s; if (e.libre) s = e.ref?.carte ? { ...CARTE[e.ref.carte[0]][e.ref.carte[1]], disc: e.ref.carte[0] } : e.ref?.wod ? { n: wod(e.ref.wod)?.n, disc: 'cross', wod: e.ref.wod } : e.ref?.prog ? seance(prog(e.ref.prog), e.ref.w, e.ref.i) : { n: e.n, disc: e.disc, vide: 1 }; else { s = seance(prog(e.prog), e.w, e.i); const p_ = prog(e.prog); if (p_?.vivant && s?.ex?.length) s = p_.vivant(s, e); }
  if (e.ry && s.ex?.length) s = { ...s, ex: s.ex.map((x, j) => x.ty === 'R' || x.p || x.max ? x : { ...x, s: e.ry < 0 ? Math.max(2, x.s - 1) : j < 2 ? x.s + 1 : x.s }) }; else if (e.ry < 0 && s.et) s = tenir(s, Math.round(duree(s) * .75));
  if (s?.ex?.length) s = adapte(s, lieuDe(e), e.sans); if (s?.flow) s = auSol(s);
  return tenir(s, e.mx || (e.prog === 'perso' ? 0 : get('set-dispo')?.max));
}
const LIEUX = { salle: 'Salle', maison: 'Chambre', dehors: 'Dehors' };
function lieux(p, s) { if (p.disc === 'velo') return ['salle', 'maison', 'dehors']; if (p.disc === 'pilates') return p.goal === 'Reformer' ? ['salle', 'maison'] : ['maison', 'salle', 'dehors']; if (p.disc === 'etir') return ['maison', 'salle', 'dehors']; if (s?.et || p.disc === 'course') return ['dehors', 'salle']; if (p.goal === 'Sans matériel') return ['maison', 'dehors', 'salle']; if (p.goal === 'Haltères' || p.goal === 'Kettlebell') return ['maison', 'salle']; return ['salle']; }
const DISPO0 = { slots: [[{ h:'18:00', min:60, l:['salle','dehors'] }],[{ h:'18:00', min:60, l:['salle','dehors'] }],[{ h:'18:00', min:60, l:['salle','dehors'] }],[{ h:'18:00', min:60, l:['salle','dehors'] }],[{ h:'18:00', min:60, l:['salle','dehors'] }],[{ h:'10:00', min:90, l:['salle','dehors'] }],[]], max: 60, deux: 0 };
const dispo = () => get('set-dispo', DISPO0);
function traits(p, i) { const s = p.wk(2)[i], leg = (s.ex || []).some(e => /^(sq|fsq|psq|dl|sdl|press|hack|rdl)$/.test(e.c)) && (EXOS[s.ex[0].c]?.[4] === 'Jambes' || EXOS[s.ex[0].c]?.[4] === 'Ischios' || /^(dl|sdl)$/.test(s.ex[0].c)); return { leg, dur: !!s.dur || (s.wod && p.lvl > 1), min: duree(s), run: !!s.et, wod: !!s.wod, l: lieux(p, s) }; }
/* Place toutes les séances d'une semaine type dans les créneaux libres : lieu, durée, jambes et séances dures espacées */
function placer(progs, start, D = dispo(), pris = []) {
  const S0 = []; for (let o = 0; o < 7; o++) slotsDe(plus(start, o), D).forEach(s => S0.push({ o, ...s, mo: moment(s.h) })); const PF = progs.map(p => D.pref?.[p.disc]); const T = progs.map(p => Array.from({ length: p.days }, (_, i) => traits(p, i))), tot = T.flat().length; let best = null;
  if (tot > S0.length) return { manque: tot - S0.length, total: tot, libres: S0.length };
  const essai = ids => { let c = 0, k = 0; const jr = Array.from({ length: 7 }, () => []), res = progs.map((p, q) => { const a = ids.slice(k, k += p.days).sort((x, y) => S0[x].o - S0[y].o || (S0[x].h < S0[y].h ? -1 : 1)), O = a.map(x => S0[x].o);
        a.forEach((x, i) => { const t = T[q][i], s = S0[x]; if (!t.l.some(z => s.l.includes(z))) c += t.run ? (s.l.some(l => CARDIO_M.some(m => materiel(l).has(m))) ? 6 : 1000) : t.wod ? 60 : 25; else if (!s.l.includes(t.l[0])) c += 3; const lim = Math.min(s.min, D.max || 999), d = t.min - lim; if (d > 5) c += d * (t.run ? .8 : .45); if (PF[q] && PF[q] !== s.mo) c += 9; if (s.nuit && (t.dur || t.leg)) c += 8; jr[s.o].push({ ...t, q }); });
        for (let i = 0; i < O.length; i++) { const g = i + 1 < O.length ? O[i + 1] - O[i] : O[0] + 7 - O[i]; c += Math.abs(g - 7 / O.length) * 2.2; if (g === 0) c += 60; } return a; });
      jr.forEach((l, o) => { const n = jr[(o + 1) % 7], leg = l.some(x => x.leg), dur = l.some(x => x.dur); if (l.length > 1) c += D.deux ? 7 : 400; if (l.length > 2) c += 60; if (leg && n.some(x => x.leg)) c += 12; if (leg && n.some(x => x.dur && x.run)) c += 9; if (dur && n.some(x => x.leg)) c += 8; if (dur && n.some(x => x.dur)) c += 6; if (leg && l.some(x => x.dur && x.run)) c += 10; });
      pris.forEach(o => jr[o].length && (c += D.deux ? 7 : 30)); if (jr.every(l => l.length)) c += 15; return { c, res }; };
  const idx = S0.map((_, i) => i); for (let t = 0; t < 7000; t++) { for (let i = idx.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [idx[i], idx[j]] = [idx[j], idx[i]]; } const e = essai(idx.slice()); if (!best || e.c < best.c) best = e; }
  return { cout: best.c, conflit: best.c >= 400, runs: progs.map((p, q) => ({ prog: p.id, start, days: best.res[q].map(x => S0[x].o), hs: best.res[q].map(x => S0[x].h), lx: best.res[q].map((x, i) => T[q][i].l.find(z => S0[x].l.includes(z)) || S0[x].l[0]), mins: best.res[q].map(x => Math.min(S0[x].min, D.max || 999)), min0: T[q].map(t => t.min) })) };
}
/* Jour indisponible : cherche un autre créneau libre dans les six jours qui suivent ou précèdent */
function deplacer(date, seul) {
  const D = dispo(), occ = occurrences(), mouv = [], pris = new Set(occ.filter(e => e.date !== date).map(e => e.date + (e.h || '')));
  for (const e of occ.filter(e => e.date === date && !e.log && !e.seul && e.disc !== 'note' && (!seul || e.key === seul))) { const p = e.prog && prog(e.prog), lx = p && p.id !== 'perso' ? lieux(p, seance(p, e.w, e.i)) : ['salle', 'dehors', 'maison']; let to = null;
    for (const n of [1, -1, 2, -2, 3, -3, 4]) { const d = plus(date, n); if (d < auj() || get('off-' + d) || to) continue; const busy = occ.filter(x => x.date === d && !x.seul).length; if (busy && !D.deux && e.prog !== 'perso') continue;
      const s = slotsDe(d, D).find(s => !pris.has(d + s.h) && s.l.some(l => lx.includes(l))); if (s && busy < 2) { to = { d, h: s.h }; pris.add(d + s.h); } }
    mouv.push({ e, to }); }
  return mouv;
}
function appliquer(e, o) { if (e.libre && !e.ev0) { const { id, ...d } = tous('ev').find(x => x.id === e.key); o.x ? del(id) : put(id, 'ev', { ...d, ...o }); } else put('ov-' + e.key, 'ov', { ...get('ov-' + e.key, {}), ...o }); }

/* ---------- charges conseillées ---------- */
function rec(ref) { const p = profil(); return p[ref] || (ref === 'dead' && p.squat ? p.squat * 1.15 : ref === 'press' && p.bench ? p.bench * .6 : ref === 'tirage' && p.bench ? p.bench * .95 : null); }
const hist = n => logs().flatMap(l => (l.ex || []).filter(e => e.n === n && e.sets?.length).map(e => ({ ...e, date: l.date })));
const e1 = (kg, r, rir = 0) => kg * (1 + (r + rir) / 30), max1 = e => Math.max(0, ...e.sets.map(([kg, r], i) => r > 0 && r <= 15 ? e1(kg, r, i === e.sets.length - 1 ? Math.min(e.rir ?? 0, 4) : 0) : 0));
function coef(run, k, w) { // forme : chaque séance corrige le plan de la suivante
  let a = 1; for (const l of logs().filter(l => l.run === run && l.w < w).sort((x, y) => x.w - y.w)) { if ([8, 15, 16].includes(l.w)) continue;
    if (k[0] === 'c') { const c = l.run2; if (!c || l.i !== 9 + +k[1] || !c.v || !c.reco) continue; const r = c.v / c.reco * (1 + (c.u === 'niveau' ? .04 : .02) * (c.e - (l.rpe || c.e))), [lo, hi] = l.w === 1 || c.test ? [.75, 1.3] : [.92, 1.08]; a *= med(lo, hi, Math.abs(r - 1) <= .015 ? 1 : r); continue; }
    const e = (l.ex || []).find(e => e.k === k); if (!e?.sets?.length || !e.reco) continue;
    if (e.ty === 'R') { const t = e.sets.reduce((x, s) => x + s[1], 0), r = t / e.reco, [lo, hi] = l.w === 1 ? [.4, 1.8] : [.85, 1.15]; a *= med(lo, hi, Math.abs(r - 1) <= .015 ? 1 : r); continue; }
    const [kg, rp] = e.sets[e.sets.length - 1]; if (!kg || !rp) continue; let r = e1(kg, rp, e.rir ?? e.rv) / e1(e.reco, e.t, e.rv); if (e.sets.length < e.s) r = Math.min(1, r);
    const [lo, hi] = l.w === 1 ? (e.ty === 'K' ? [.85, 1.15] : [.5, 1.8]) : l.w === 2 ? [.85, 1.15] : e.new ? [.65, 1.5] : [.92, 1.06]; a *= med(lo, hi, Math.abs(r - 1) <= .015 ? 1 : r); }
  return a;
}
function conseil(e, ctx = {}) { // renvoie { kg: [par série] , reps, txt }, corrigé par la forme du moment
  const c = conseil0(e, ctx); if (!c.kg) return c; const d = hist(e.n).pop()?.date || (ctx.run && logs().at(-1)?.date), j = d ? ecart(d, auj()) : 0, a = j > 28 ? .88 : j > 13 ? .94 : 1, f = Math.min(a, forme('muscu')); if (f === 1) return c;
  const inc = e.inc || EXOS[e.c]?.[3] || 2.5; return { kg: c.kg.map(k => Math.max(inc, pas(k * f, inc))), txt: a <= f ? `Reprise après ${j} jours : un peu plus léger` : 'Allégé cette semaine, le temps de récupérer' };
}
function conseil0(e, ctx = {}) {
  const X = EXOS[e.c] || EXOS[NOMC[sansAccent(e.n)]], inc = e.inc || X?.[3] || 2.5, S_ = kg => ({ kg: Array(e.s).fill(kg) });
  if (e.ty === 'R') { const t = e.max ? e.t : Math.max(1, Math.round(e.t * (ctx.run ? coef(ctx.run, e.k, ctx.w) : 1))); return { tot: t, txt: e.max ? 'Une série, autant que possible' : t + ' au total, en petites séries' }; }
  if (e.f) { const R = rec(e.ref); if (!R) return { txt: 'Renseigne tes records dans le profil' }; const a = ctx.run ? coef(ctx.run, e.k, ctx.w) : 1, kg = pas(R * e.f * a / (e.ty === 'T' ? 1 : 1 + (e.t + e.rir) / 30), inc); return { ...S_(kg), txt: Math.abs(a - 1) > .012 ? (a > 1 ? 'Ajusté vers le haut selon tes dernières séances' : 'Allégé selon tes dernières séances') : '' }; }
  if (X && !X[1]) { const h = hist(e.n).pop(); return { txt: h ? 'La dernière fois : ' + h.sets.map(s => s[1]).join(', ') : '' }; }
  if (e.p) { const ref = X?.[1], cr = { bench: 'bp', squat: 'sq', dead: 'dl', press: 'ohp' }[ref], R = Math.max(rec(ref) || 0, ...(EXOS[cr] ? hist(EXOS[cr][0]).filter(h => ecart(h.date, auj()) < 90).map(h => max1(h) * .98) : [])) || null; if (!R) return { txt: 'Renseigne ton record pour voir les charges' }; return { kg: e.p.map(([p]) => pas(R * (e.abs ? 1 : .9) * p + (e.plus || 0), inc)), txt: '' }; }
  const H0 = hist(e.n), H1 = H0.filter(h => (h.rv ?? 2) < 4), H = H1.length ? H1 : H0, L = H[H.length - 1], top = e.r2 || e.r; // une semaine allégée ne compte pas comme référence
  if (L && L.sets.some(s => s[0])) { const kg = L.sets[L.sets.length - 1][0] || L.sets[0][0], rs = L.sets.map(s => s[1]), memes = Math.abs((L.r2 || L.r || L.t || top) - top) < 3; let v;
    if (e.rir >= 4) v = [kg * .88, 'Semaine allégée']; else if (!memes) v = [max1(L) * .97 / (1 + (top + (e.rir ?? 2)) / 30), 'Calculé depuis ta dernière perf'];
    else if (rs.length >= Math.min(e.s, L.s || e.s) && rs.every(r => r >= top) && ((L.rir ?? 1) >= 1 || L.rv === 0 && !L.sets.some(q => q[2] === 'e'))) { const p = L.rir >= 4 ? Math.max(inc, pas(Math.min(inc * 2, kg * .075), inc)) : inc; v = [Math.max(kg + inc, pas(kg + p, inc)), L.rir >= 4 ? 'C’était facile la dernière fois : on monte franchement' : 'Tu montes : toutes tes séries étaient complètes']; }
    else if (L.rir === 0 && rs.every(r => r >= top)) v = [kg, 'Tu étais à la limite : même charge, pour la rendre solide'];
    else { const P = H[H.length - 2], rate = x => x && x.sets.some(s => s[1] < (e.r || 1)); v = rate(L) && rate(P) ? [kg * .9, 'On redescend un peu pour repartir'] : [kg, 'Même charge, vise une rep de plus']; }
    return { ...S_(pas(v[0], inc)), txt: v[1] }; }
  const R = X && rec(X[1]); if (!R) return { txt: 'Commence léger et note ta charge' };
  return { ...S_(Math.max(inc, pas(R * X[2] * .9 / (1 + (top + (e.rir ?? 2)) / 30), inc))), txt: 'Estimation de départ, ajuste si besoin' };
}
const vma = () => profil().vma || 12, vit = z => ZONES[z].p ? vma() * ZONES[z].p : 5.5, allure = v => v ? hms(3600 / v) + '/km' : '';
function cardio(c, ctx) { const a = (ctx.run ? coef(ctx.run, 'c' + c.d, ctx.w) : 1) * forme('course'); return c.u === 'niveau' ? Math.max(1, Math.round(c.v * (profil().niv || 5) / 5 * a)) : Math.round(c.v * (profil().vma || 15) / 15 * a * 10) / 10; }
const sch = e => e.ty === 'R' ? (e.max ? '1 série max' : e.t + ' au total') : e.p ? [...new Set(e.p.map(x => x[1] + (x[2] ? '+' : '')))].length === 1 ? e.s + ' × ' + e.p[0][1] + (e.p[e.s - 1][2] ? ', la dernière au max' : '') : e.p.map(x => x[1] + (x[2] ? '+' : '')).join(', ') : e.s + ' × ' + (e.max ? 'max' : e.r + (e.r2 ? ' à ' + e.r2 : '') + (e.sec ? ' s' : '')) + (e.amrap ? ', la dernière au max' : '');

/* Lecture d'un programme collé ou tapé à la main */
function lireTexte(t) {
  const ses = []; let cur = null; for (let l of t.split('\n')) { l = l.replace(/[|\t;]+/g, ' ').replace(/^[\s\-•*·\d]+[.)]\s+|^[\s\-•*·]+/, '').replace(/\s+/g, ' ').trim(); if (!l) continue;
    let m = l.match(/(\d+)\s*(?:x|×|\*|séries? de|series? de|séries? x)\s*(\d+|max|amrap)\s*(?:(?:-|–|à|a)\s*(\d+))?\s*(s\b|sec\w*)?/i), s, r; if (!m) { const y = l.match(/(\d+)\s*s[ée]ries?\D+(\d+)(?:\s*(?:-|–|à)\s*(\d+))?\s*r[ée]p/i); if (y) m = y; }
    if (!m) { if (/^(repos|note|semaine|s[ée]ries|exercice)/i.test(l) && cur) continue; cur = { n: l.replace(/[:#]+$/g, '').replace(/^#+\s*/, '').slice(0, 60), sub: '', ex: [] }; ses.push(cur); continue; }
    if (!cur) { cur = { n: 'Séance 1', sub: '', ex: [] }; ses.push(cur); } const reste = l.slice(m.index + m[0].length); let n = l.slice(0, m.index).replace(/[:,(\-–]+\s*$/, '').trim() || reste.replace(/[,(].*$/, '').trim(); if (!n) n = 'Exercice';
    const q = l.slice(m.index + m[0].length).match(/(\d+)\s*min(?:ute)?s?\s*(\d+)?|(\d+)\s*(?:s\b|sec|")/i), rest = q ? (q[1] ? +q[1] * 60 + +(q[2] || 0) : +q[3]) : 90, c = NOMC[sansAccent(n)], mx = /max|amrap/i.test(m[2]);
    cur.ex.push({ n: c ? EXOS[c][0] : n[0].toUpperCase() + n.slice(1), ...(c ? { c } : {}), s: Math.min(20, +m[1]), r: mx ? 0 : +m[2], ...(mx ? { max: 1 } : {}), ...(m[3] ? { r2: +m[3] } : {}), ...(m[4] ? { sec: 1 } : {}), rest: Math.min(600, rest), rir: 2 }); }
  return ses.filter(s => s.ex.length);
}
const versTexte = ses => ses.map(s => s.n + '\n' + s.ex.map(e => `${e.n} ${e.s}x${e.max ? 'max' : e.r + (e.r2 ? '-' + e.r2 : '') + (e.sec ? 's' : '')} ${e.rest}s`).join('\n')).join('\n\n');

/* ---------- plusieurs programmes ensemble ---------- */
const grands = () => actifs().filter(r => !prog(r.prog).mini && !r.apres);
const jourPerso = () => actifs().some(r => r.prog === 'perso');
function reserves(start) { const out = new Set(); for (const e of occurrences()) { const o = ecart(start, e.date); if (o >= 0 && o < 7 && (e.prog === 'perso' || e.libre && e.disc !== 'note') && !e.log) out.add(o); } return [...out]; }
function majRun(id, res, start, w) { // nouveaux jours à partir de la semaine w, sans toucher au passé
  const r = get(id), L = res.days.map((o, i) => ({ o: ((dow(start) + o) % 7 - dow(r.start) + 7) % 7, h: res.hs[i], m: res.mins[i], l: res.lx[i] })).sort((a, b) => a.o - b.o || (a.h < b.h ? -1 : 1)), v = { w, days: L.map(x => x.o), hs: L.map(x => x.h), mins: L.map(x => x.m), lx: L.map(x => x.l) };
  put(id, 'run', { ...r, v: [...(r.v || []).filter(x => x.w < w), v] });
}
const semaineAu = (r, d) => { let w = 1; while (w < semaines_(r) && (glisse(r.id, plus(r.start, (w - 1) * 7)) || '9999') < d) w++; return w; };
