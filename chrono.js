// Chronomètre : repos, chrono, max de tours, chaque minute, intervalles, guide de course.
// Le temps est calculé depuis l'heure de départ : il reste juste même si l'écran s'éteint.
const ico = (p, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I = { cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', halt:'<path d="M7 8v8M4 10v4M17 8v8M20 10v4M7 12h10"/>', run:'<circle cx="15.5" cy="4.5" r="1.8"/><path d="m7 9 4-2 4 3-3 4 3 3v4M11.500 14 9 17H5M15 10l2 2h3"/>', cross:'<path d="M13 3 6 13h5l-1 8 8-11h-5z"/>', data:'<path d="M5 20V11M12 20V5M19 20v-6"/>', tps:'<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M10 3h4"/>', reg:'<path d="M5 7h8M17 7h2M5 17h2M11 17h8"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', ok:'<path d="m5 12.500 4.500 4.500L19 7.500"/>', ret:'<path d="m14.500 5-7 7 7 7"/>', av:'<path d="m9.500 5 7 7-7 7"/>', x:'<path d="m6 6 12 12M18 6 6 18"/>', plus:'<path d="M12 5v14M5 12h14"/>', play:'<path d="M8 5.500v13l10.500-6.500z"/>', pause:'<path d="M8 5h2.500v14H8zM13.500 5H16v14h-2.500z"/>', de:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9h.01M15 15h.01M12 12h.01M15 9h.01M9 15h.01"/>' };
let audio = null, verrou = null;
function son(f = 880, d = .13, v = .35) { if (profil().son === 0) return; try { audio ||= new (window.AudioContext || webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f; g.gain.setValueAtTime(v, audio.currentTime); g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + d); o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + d); } catch {} }
const eveil = async on => { try { if (on && !verrou) { verrou = await navigator.wakeLock.request('screen'); verrou.addEventListener('release', () => verrou = null); } if (!on && verrou) { verrou.release(); verrou = null; } } catch {} };
const FOND = { e:'#b8321f', r:'#1b1426', p:'#4a3a8c', c:'#1c63c9', x:'#a35c00', f:'#1f6b46' };

const T = { o: LS.get(K('t'), null), der: null, ouvert: false,
  ms() { const o = this.o; return o.acc + (o.t0 ? Date.now() - o.t0 : 0); },
  /* seg : [{ n, d (secondes, 0 = libre), k: couleur, sub }] */
  lancer(o, plein = true) { this.o = { acc: 0, t0: Date.now(), tours: 0, ...o }; this.der = null; this.fin = 0; son(660, .05, .01); eveil(true); this.sauve(); if (plein) this.ouvrir(); this.dessine(); },
  sauve() { LS.set(K('t'), this.o); },
  pos() { let s = this.ms() / 1000, i = 0; const g = this.o.seg; while (i < g.length && g[i].d && s >= g[i].d) { s -= g[i].d; i++; } return i >= g.length ? { fini: 1, i: g.length - 1 } : { i, s, seg: g[i], reste: g[i].d ? g[i].d - s : null }; },
  pause() { const o = this.o; if (o.t0) { o.acc = this.ms(); o.t0 = 0; eveil(false); } else { o.t0 = Date.now(); son(660, .05, .01); eveil(true); } this.sauve(); this.dessine(); },
  saute(n) { const p = this.pos(), g = this.o.seg; if (p.fini) return; const v = Math.max(0, Math.min(g.length, p.i + n)); let t = 0; for (let i = 0; i < v; i++) t += g[i].d; if (n < 0 && p.s > 3) t = g.slice(0, p.i).reduce((a, x) => a + x.d, 0); this.o.acc = t * 1000; if (this.o.t0) this.o.t0 = Date.now(); this.sauve(); this.dessine(); },
  ajoute(s) { const p = this.pos(); if (p.fini) return; this.o.seg[p.i].d = Math.max(Math.ceil(p.s) + 1, this.o.seg[p.i].d + s); this.sauve(); this.dessine(); },
  stop() { const o = this.o; this.o = null; this.sauve(); eveil(false); this.fermer(); this.dessine(); return o; },
  ouvrir() { this.ouvert = true; const d = $('#chrono'); if (!d.open) d.showModal(); this.dessine(); }, fermer() { this.ouvert = false; const d = $('#chrono'); if (d.open) d.close(); },
  temps() { return this.o ? Math.round((this.o.tfin ?? this.ms()) / 1000) : 0; },
  tic() {
    if (!this.o) return; const o = this.o; if (!o.t0 && !o.fini) return; const p = o.fini ? { fini: 1 } : this.pos(), k = p.fini ? 'fin' : p.i + ':' + (p.reste != null ? Math.ceil(p.reste) : Math.floor(p.s)); if (k === this.der) return;
    const av = this.der; this.der = k;
    if (p.fini) { if (!o.fini) { o.fini = 1; o.tfin = o.seg.reduce((a, x) => a + x.d, 0) * 1000; o.acc = o.tfin; o.t0 = 0; this.sauve(); [0, 180, 360].forEach(t => setTimeout(() => son(1040, .25), t)); try { navigator.vibrate?.([200, 80, 200]); } catch {} if (o.mode === 'repos') { setTimeout(() => { if (this.o === o) this.stop(); }, 1500); } } }
    else { if (p.seg.air != null) { if (av && +av.split(':')[0] !== p.i) son(p.seg.n === 'Inspire' ? 392 : p.seg.n === 'Souffle' ? 294 : 330, .25, .05); } else if (p.reste != null && p.reste <= 3 && p.reste > .05) son(700, .1); if (p.seg.air == null && av && +av.split(':')[0] !== p.i) { son(p.seg.k === 'r' ? 520 : 1040, .35); try { navigator.vibrate?.(120); } catch {} } }
    this.dessine();
  },
  dessine() {
    const o = this.o, m = $('#mini'), d = $('#chrono'); document.body.classList.toggle('tps', !!o); if (!o) { m.hidden = true; if (d.open) d.close(); return; }
    const p = o.fini ? { fini: 1, i: o.seg.length - 1, seg: o.seg.at(-1) } : this.pos(), s = p.fini ? { n: 'Terminé', k: 'f' } : p.seg, aff = p.fini ? hms(o.tfin / 1000) : p.reste != null ? hms(Math.ceil(p.reste)) : hms(p.s), marche = !!o.t0;
    const parent = $('#feuille').open ? $('#feuille') : document.body; if (m.parentNode !== parent) parent.append(m);
    m.hidden = this.ouvert; if (!this.ouvert) { if (m.dataset.k !== o.mode + marche + p.fini) { m.dataset.k = o.mode + marche + p.fini; m.innerHTML = `<button data-a="tps:ouvrir" style="background:none;padding:0;display:flex;align-items:center;gap:12px;flex:1"><b></b><span class="p"></span></button>${o.mode === 'repos' ? '<button data-a="tps:moins">−15</button><button data-a="tps:plus">+15</button><button data-a="tps:stop">Passer</button>' : `<button data-a="tps:pause">${p.fini ? 'Voir' : marche ? 'Pause' : 'Reprendre'}</button>`}`; } $('b', m).textContent = aff; $('span', m).textContent = s.n; }
    if (!this.ouvert) return; d.style.setProperty('--fond', s.k === 'x' && o.fond || FOND[s.k] || FOND.e); d.classList.toggle('av', !!(s.g || s.air != null)); const c = [o.mode, marche, p.fini, p.i, o.tours].join(); if (d.dataset.k !== c) { d.dataset.k = c; const nx = o.seg[p.i + 1];
      d.innerHTML = `<div class="r ec"><button class="rond" data-a="tps:reduire" aria-label="Réduire">${ico('<path d="m6 9.500 6 6 6-6"/>')}</button><span>${esc(o.n || '')}</span><button class="rond" data-a="tps:abandon" aria-label="Arrêter">${ico(I.x)}</button></div>
      <div class="ml">${s.g ? `<div class="cfig">${dessin(s.g, { pose: 1, part: GESTES[s.g]?.z })}</div>` : s.air != null ? `<div class="souffle"><i style="--de:${s.n === 'Inspire' ? .45 : s.n === 'Souffle' ? 1 : s.air ? 1 : .45};--a:${s.n === 'Inspire' ? 1 : s.n === 'Souffle' ? .45 : s.air ? 1 : .45};--t:${s.d}s;animation-play-state:${marche ? 'running' : 'paused'}"></i></div>` : ''}<div class="ph">${esc(s.n)}${s.rep ? ` ${s.rep}` : ''}</div><div class="gr" role="timer"></div><div class="bar" ${p.fini || p.reste == null ? 'hidden' : ''}><i></i></div><div class="p2">${esc(p.fini ? '' : s.sub || (nx && o.seg.length > 1 ? 'Ensuite : ' + nx.n.toLowerCase() : ''))}</div>${o.txt && !p.fini ? `<ul>${o.txt.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}${o.mode === 'amrap' || o.cpt ? `<div class="p2">${o.tours} tour${o.tours > 1 ? 's' : ''}</div>` : ''}</div>
      <div class="cm">${p.fini || o.mode === 'ft' && !marche && o.acc > 0 ? `${p.fini ? '' : `<button class="ac" data-a="tps:pause">Reprendre</button>`}<button class="ac" style="background:#fff;color:#141a33;min-width:170px" data-a="tps:finir">${o.sortie ? 'Enregistrer' : 'Fermer'}</button>` : `${o.mode === 'amrap' || o.cpt ? `<button class="ac" data-a="tps:tour">+1 tour</button>` : o.seg.length > 1 ? `<button class="ac" data-a="tps:arriere">Avant</button>` : `<button class="ac" data-a="tps:zero">Zéro</button>`}<button class="go" data-a="tps:pause" aria-label="${marche ? 'Pause' : 'Départ'}">${ico(marche ? I.pause : I.play)}</button>${o.mode === 'ft' ? `<button class="ac" data-a="tps:finir">Fini</button>` : o.seg.length > 1 ? `<button class="ac" data-a="tps:suivant">Suivant</button>` : o.sortie ? `<button class="ac" data-a="tps:finir">Fini</button>` : `<button class="ac" data-a="tps:plus">+15 s</button>`}`}</div>`; }
    $('.gr', d).textContent = aff; const b = $('.bar i', d); if (b && p.reste != null) b.style.width = 100 * p.reste / p.seg.d + '%';
  },
};
setInterval(() => T.tic(), 150);
document.addEventListener('visibilitychange', () => { if (!document.hidden && T.o?.t0) { eveil(true); T.tic(); } });
const PREP = { n: 'Prépare-toi', d: 10, k: 'p' };
const MODES = {
  repos: (c) => ({ mode: 'repos', n: 'Repos', seg: [{ n: 'Repos', d: c.s, k: 'r' }] }),
  ft: (c) => ({ mode: 'ft', n: c.n || 'Chrono', seg: [PREP, { n: c.cap ? 'Limite ' + c.cap + ' min' : 'Chrono', d: 0, k: c.k || 'e' }], cpt: c.cpt }),
  amrap: (c) => ({ mode: 'amrap', n: c.n || 'Max de tours', seg: [PREP, { n: 'Max de tours', d: c.m * 60, k: 'x' }] }),
  emom: (c) => ({ mode: 'emom', n: c.n || 'Chaque minute', seg: [PREP, ...Array.from({ length: c.nb }, (_, i) => ({ n: 'Minute', rep: i + 1 + ' sur ' + c.nb, d: c.s || 60, k: i % 2 ? 'x' : 'e' }))] }),
  int: (c) => ({ mode: 'int', n: c.n || 'Intervalles', seg: [PREP, ...Array.from({ length: c.nb }, (_, i) => [{ n: c.w || 'Effort', rep: i + 1 + ' sur ' + c.nb, d: c.on, k: 'c' }, ...(c.off && i < c.nb - 1 ? [{ n: 'Repos', d: c.off, k: 'r' }] : []), ...(c.rp && (i + 1) % c.rp === 0 && i < c.nb - 1 ? [{ n: 'Repos entre les tours', d: 60, k: 'r' }] : [])]).flat()] }),
};
function tpsWod(w, lim) { if (lim) w = { ...w, m: lim }; const b = { n: w.n }; let o = w.t === 'amrap' ? MODES.amrap({ ...b, m: w.m }) : w.t === 'emom' ? MODES.emom({ ...b, nb: w.m }) : w.t === 'int' && w.iv ? MODES.int({ ...b, on: w.iv[0], off: w.iv[1], nb: w.iv[2], w: w.iv[3], rp: w.rp }) : MODES.ft({ ...b, k: 'x', cpt: w.r, cap: lim }); return { ...o, txt: w.txt.slice(0, 8) }; }
function tpsCourse(s, sup = 'route') { return { mode: 'guide', n: s.n, seg: [PREP, ...lireEtapes(s.et).map(x => ({ n: nomZ(x.z, sup), rep: x.rep ? '· ' + x.rep : '', d: x.s, k: 'mr'.includes(x.z) ? 'r' : x.z === 'f' ? 'x' : 'c', sub: cible(x.z, sup, x.s) }))] }; }
/* une suite de mouvements minutés : échauffement, étirements, pilates, respiration */
function tpsFlow(s, disc) { return { mode: 'guide', n: s.n, fond: SPORTS[disc || s.disc]?.c, seg: [PREP, ...s.flow.map((x, i) => ({ n: x.r ? 'Change de position' : x.n, d: x.d, k: x.r ? 'r' : 'x', g: x.g || (x.r ? s.flow[i + 1]?.g : ''), air: x.air, rep: x.air != null ? x.i + ' sur ' + x.t : '', sub: x.r ? 'Ensuite : ' + (s.flow[i + 1]?.n.toLowerCase() || '') : x.g ? (x.cote ? cap2(x.cote) + '. ' : '') + GESTES[x.g].k : ' ' }))] }; }
const cap2 = t => t[0].toUpperCase() + t.slice(1);
function tpsListe(n, L) { return { mode: 'guide', n, seg: [PREP, ...L.filter(x => x[1]).map(([a, d, sub]) => ({ n: a, d, k: 'x', sub: sub || '', rep: '' }))] }; }
